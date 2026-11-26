import express from 'express';
import cookieParser from 'cookie-parser';
import { helmetMiddleware, corsMiddleware, sanitizeMiddleware, apiLimiter } from './middleware/security.js';
import { authRouter } from './routes/auth.js';
import { productsRouter } from './routes/products.js';
import { enquiriesRouter } from './routes/enquiries.js';
import { categoryRouter } from './routes/categories.js';
import { isProduction } from './config/env.js';

export const app = express();
app.disable('x-powered-by');
app.set('trust proxy', isProduction ? 1 : false);
app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use(express.json({ limit: '32kb', strict: true }));
app.use(express.urlencoded({ extended: false, limit: '16kb' }));
app.use(cookieParser());
app.use(sanitizeMiddleware);
app.use('/api', apiLimiter);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/auth', authRouter);
app.use('/products', productsRouter);
app.use('/enquiries', enquiriesRouter);
app.use('/category', categoryRouter)
app.get('/',(req,res,next)=>{
  res.status(200).json({message:"Connection is established"});

})

app.use((_req, res) => res.status(404).json({ error: 'Not found' }));
app.use((err, _req, res, _next) => {
  if (err?.name === 'ZodError') return res.status(400).json({ error: 'Invalid request data', details: err.issues?.map(i => ({ path: i.path, message: i.message })) });
  if (err?.code === 11000) return res.status(409).json({ error: 'A record with those details already exists' });
  if (err?.message?.includes('Origin not allowed')) return res.status(403).json({ error: 'Origin not allowed' });
  console.error('API error:', isProduction ? err?.name : err);
  res.status(500).json({ error: 'Internal server error' });
});

app.use((_req,res,_next)=>{
  Object.defineProperty(_req, "query", {
    ...Object.getOwnPropertyDescriptor(_req, "query"),
    value: _req.query,
    writable: true,
  });
  _next();
})