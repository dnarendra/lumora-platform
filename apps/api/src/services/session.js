import { randomUUID } from 'node:crypto';
import { env, isProduction } from '../config/env.js';
import { createAccessToken, createRefreshToken } from '../utils/tokens.js';
import { sha256 } from '../utils/crypto.js';

const baseCookie = {
  secure: isProduction,
  sameSite: 'strict',
  path: '/',
  ...(env.COOKIE_DOMAIN ? { domain: env.COOKIE_DOMAIN } : {})
};

export async function issueSession(user, res) {
  const sessionId = randomUUID();
  const refreshToken = await createRefreshToken(user, sessionId);
  const expiresAt = new Date(Date.now() + env.REFRESH_TOKEN_TTL_DAYS * 86400000);
  user.refreshSessions.push({ sessionId, tokenHash: sha256(refreshToken), expiresAt });
  await user.save();

  const accessToken = await createAccessToken(user);
  res.cookie('lumora_access', accessToken, {
    ...baseCookie, httpOnly: true, maxAge: 10 * 60 * 1000
  });
  res.cookie('lumora_refresh', refreshToken, {
    ...baseCookie, httpOnly: true, maxAge: env.REFRESH_TOKEN_TTL_DAYS * 86400000
  });
}

export function clearSessionCookies(res) {
  res.clearCookie('lumora_access', { ...baseCookie, httpOnly: true });
  res.clearCookie('lumora_refresh', { ...baseCookie, httpOnly: true });
  res.clearCookie('lumora_csrf', { ...baseCookie, httpOnly: false });
}
