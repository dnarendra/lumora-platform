import helmet from 'helmet';
import cors from 'cors';
//import mongoSanitize from 'express-mongo-sanitize';
import { rateLimit } from 'express-rate-limit';
import { env, isProduction } from '../config/env.js';

export const crossOrigins = {
  origin: ["http://localhost:4200", "*"],
  default: "http://localhost:4200"
}
crossOrigins['origin'].push(env.WEB_ORIGIN);

export const headersList = [
  "Origin", "X-Requested-With", "Content-Type", "Accept", "Authorization", "x-client-key", "x-client-token", "x-client-secret",
  "Access-Control-Allow-Origin", "X-CSRF-Token"
];

export const helmetMiddleware = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      baseUri: ["'self'"],
      objectSrc: ["'none'"],
      frameAncestors: ["'none'"],
      formAction: ["'self'"],
      imgSrc: ["'self'", 'https:', 'data:'],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
      scriptSrc: ["'self'"],
      upgradeInsecureRequests: isProduction ? [] : null
    }
  },
  crossOriginEmbedderPolicy: false,
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' }
});

export const corsMiddleware = cors({
  // origin(origin, callback) {
  //   console.log(origin);
  //   if (!origin || origin === env.WEB_ORIGIN || crossOrigins.origin.includes(origin)) return callback(null, true);
  //   return callback(new Error('Origin not allowed by CORS'));
  // },
  origin: crossOrigins.origin,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  //allowedHeaders: ['Content-Type','X-CSRF-Token']
  allowedHeaders: [...headersList],
  exposedHeaders: ["X-Custom-Header"],
  credentials: true,
  maxAge: 86400,
  optionsSuccessStatus: 204,
  preflightContinue: false,
});

export const setHeaders = (_req, res, next) => {
  let httpHeadersOrigin = '';
  if (_req.headers.origin) httpHeadersOrigin = _req.headers.origin.toLowerCase();
  const origin = crossOrigins.origin.includes(httpHeadersOrigin) ? _req.headers.origin : crossOrigins.default;

  res.setHeaders("Access-Control-Allow-Origin", '*');
  res.setHeaders("Access-Control-Allow-Credentials", true);
  res.setHeaders("Access-Control-Allow-Headers", headersList);
  res.setHeaders("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS")

  if (res.method === 'OPTIONS') {
    return res.status(200).end();
  }
  next();
}

// export const sanitizeMiddleware = mongoSanitize({
//   replaceWith: '_',
//   onSanitize: ({ req }) => console.warn('Rejected MongoDB operator input', { path: req.path })
// });

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again later.' }
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: { error: 'Too many authentication attempts. Try again later.' }
});
