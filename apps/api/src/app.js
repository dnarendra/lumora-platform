import express from 'express';
import cookieParser from 'cookie-parser';
import { xss } from 'express-xss-sanitizer';
import { helmetMiddleware, corsMiddleware, setHeaders, apiLimiter } from './middleware/security.js';
import { authRouter } from './routes/auth.js';
import { productsRouter } from './routes/products.js';
import { enquiriesRouter } from './routes/enquiries.js';
import { applicationsRouter, categoriesRouter, colorTemperatureRouter, wattageRouter } from "./routes/categories.js";
import { isProduction } from './config/env.js';
import { uploadRouter } from './routes/upload.js';
import { llmRouter } from './routes/llm.js';

export const app = express();
app.disable('x-powered-by');
app.set('trust proxy', isProduction ? 1 : false);
app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use(express.json({ limit: '32kb', strict: true }));
app.use(express.urlencoded({ extended: false, limit: '16kb' }));
app.use(cookieParser());
//app.use(sanitizeMiddleware);
//app.use(xss());
app.use('/api', apiLimiter);
// app.use('/v1', apiLimiter);
// app.use('/',apiLimiter);

const apiRouter = express.Router();
apiRouter.get('/health', (_req, res) => res.json({ status: 'ok' }));
apiRouter.use('/auth', authRouter);
apiRouter.use('/products', productsRouter);
apiRouter.use('/enquiries', enquiriesRouter);
apiRouter.use('/categories', categoriesRouter);
apiRouter.use('/wattage', wattageRouter);
apiRouter.use('/colorTemperature', colorTemperatureRouter);
apiRouter.use('/applications', applicationsRouter);
apiRouter.use('/upload', uploadRouter);
apiRouter.use('/', llmRouter);

//app.use('/api', apiRouter);
// app.use('/v1', apiRouter);
app.use(apiRouter);

app.get('/', (req, res, next) => {
  res.status(200).json({ message: "Connection is established" });
});
app.use(setHeaders);

app.use((_req, res) => res.status(404).json({ error: 'Not found' }));
app.use((err, _req, res, _next) => {
  if (err?.name === 'ZodError') return res.status(400).json({ error: 'Invalid request data', details: err.issues?.map(i => ({ path: i.path, message: i.message })) });
  if (err?.code === 11000) return res.status(409).json({ error: 'A record with those details already exists' });
  if (err?.message?.includes('Origin not allowed')) return res.status(403).json({ error: 'Origin not allowed' });
  console.error('API error:', isProduction ? err?.name : err);
  res.status(500).json({ error: 'Internal server error' });
});