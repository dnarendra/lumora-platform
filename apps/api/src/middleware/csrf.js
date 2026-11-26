import { randomToken, safeEqual } from '../utils/crypto.js';
import { env, isProduction } from '../config/env.js';

const cookieOptions = {
  httpOnly: false,
  secure: isProduction,
  sameSite: 'strict',
  path: '/',
  ...(env.COOKIE_DOMAIN ? { domain: env.COOKIE_DOMAIN } : {})
};

export function issueCsrf(req, res) {
  const token = randomToken(32);
  res.cookie('lumora_csrf', token, cookieOptions);
  res.json({ csrfToken: token });
}

export function requireCsrf(req, res, next) {
  const cookie = req.cookies?.lumora_csrf;
  const header = req.get('X-CSRF-Token');
  if (!cookie || !header || !safeEqual(cookie, header)) {
    return res.status(403).json({ error: 'CSRF validation failed' });
  }
  next();
}
