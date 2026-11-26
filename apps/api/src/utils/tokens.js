import { SignJWT, jwtVerify } from 'jose';
import { env } from '../config/env.js';

const accessKey = new TextEncoder().encode(env.ACCESS_TOKEN_SECRET);
const refreshKey = new TextEncoder().encode(env.REFRESH_TOKEN_SECRET);

export async function createAccessToken(user) {
  return new SignJWT({ role: user.role, email: user.email })
    .setProtectedHeader({ alg: 'HS256', typ: 'JWT' })
    .setSubject(user.id)
    .setIssuer('lumora-api')
    .setAudience('lumora-web')
    .setIssuedAt()
    .setExpirationTime(env.ACCESS_TOKEN_TTL)
    .sign(accessKey);
}
export async function createRefreshToken(user, sessionId) {
  return new SignJWT({ sid: sessionId, typ: 'refresh' })
    .setProtectedHeader({ alg: 'HS256', typ: 'JWT' })
    .setSubject(user.id)
    .setIssuer('lumora-api')
    .setAudience('lumora-refresh')
    .setIssuedAt()
    .setExpirationTime(`${env.REFRESH_TOKEN_TTL_DAYS}d`)
    .sign(refreshKey);
}
export async function verifyAccess(token) {
  return (await jwtVerify(token, accessKey, { issuer: 'lumora-api', audience: 'lumora-web' })).payload;
}
export async function verifyRefresh(token) {
  return (await jwtVerify(token, refreshKey, { issuer: 'lumora-api', audience: 'lumora-refresh' })).payload;
}
