import { Router } from 'express';
import argon2 from 'argon2';
import { boolean, z } from 'zod';
import { Permission, Role, User } from '../models/User.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { requireCsrf, issueCsrf } from '../middleware/csrf.js';
import { authLimiter } from '../middleware/security.js';
import { issueSession, clearSessionCookies } from '../services/session.js';
import { randomToken, sha256 } from '../utils/crypto.js';
import { verifyRefresh, createAccessToken, createRefreshToken } from '../utils/tokens.js';
import { env } from '../config/env.js';

export const authRouter = Router();

const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().trim().max(254).transform(v => v.toLowerCase()),
  password: z.string().min(12).max(128)
});
const loginSchema = z.object({
  email: z.email().max(254).transform(v => v.toLowerCase()),
  password: z.string().min(1).max(128)
});
const resetSchema = z.object({
  token: z.string().min(20).max(200),
  password: z.string().min(12).max(128)
});
const roleSchema=z.object({
  name:z.string().min(4).max(20).transform((v)=>v.toLowerCase()),
  summary:z.string().max(500).optional(),
  description:z.string().max(5000).optional(),
  permissions:z.array().optional(),
  status:boolean().optional(),
});
const permissionSchema=z.object({
  name:z.string().max(20).transform((v)=>v.toLowerCase()),
  description:z.string().optional()
});
authRouter.get('/csrf', issueCsrf);

authRouter.post('/register', authLimiter, requireCsrf, async (req, res, next) => {
  try {
    const data = registerSchema.parse(req.body);
    const exists = await User.exists({ email: data.email });
    if (exists) return res.status(409).json({ error: 'Unable to create account with those details' });
    const passwordHash = await argon2.hash(data.password, { type: argon2.argon2id });
    const user = await User.create({ name: data.name, email: data.email, passwordHash });
    await issueSession(user, res);
    res.status(201).json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (e) { next(e); }
});

authRouter.post('/login', authLimiter, requireCsrf, async (req, res, next) => {
  try {
    const data = loginSchema.parse(req.body);
    const user = await User.findOne({ email: data.email }).select('+passwordHash');
    const generic = { error: 'Invalid email or password' };
    if (!user || !user.isActive || (user.lockedUntil && user.lockedUntil > new Date())) return res.status(401).json(generic);
    const valid = await argon2.verify(user.passwordHash, data.password);
    if (!valid) {
      user.failedLoginCount += 1;
      if (user.failedLoginCount >= 8) user.lockedUntil = new Date(Date.now() + 15 * 60 * 1000);
      await user.save();
      return res.status(401).json(generic);
    }
    user.failedLoginCount = 0;
    user.lockedUntil = null;
    user.lastLoginAt = new Date();
    await issueSession(user, res);
    res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (e) { next(e); }
});

authRouter.post('/refresh', requireCsrf, async (req, res) => {
  try {
    const raw = req.cookies?.lumora_refresh;
    if (!raw) return res.status(401).json({ error: 'Session expired' });
    const payload = await verifyRefresh(raw);
    const user = await User.findById(payload.sub);
    if (!user || !user.isActive) return res.status(401).json({ error: 'Session expired' });
    const session = user.refreshSessions.find(s => s.sessionId === payload.sid);
    if (!session || session.expiresAt < new Date() || session.tokenHash !== sha256(raw)) {
      user.refreshSessions = user.refreshSessions.filter(s => s.sessionId !== payload.sid);
      await user.save();
      clearSessionCookies(res);
      return res.status(401).json({ error: 'Session expired' });
    }
    user.refreshSessions = user.refreshSessions.filter(s => s.sessionId !== payload.sid);
    const { issueSession: issue } = await import('../services/session.js');
    await issue(user, res);
    res.json({ ok: true });
  } catch {
    clearSessionCookies(res);
    res.status(401).json({ error: 'Session expired' });
  }
});

authRouter.post('/logout', requireCsrf, async (req, res) => {
  try {
    const raw = req.cookies?.lumora_refresh;
    if (raw) {
      const payload = await verifyRefresh(raw);
      await User.updateOne({ _id: payload.sub }, { $pull: { refreshSessions: { sessionId: payload.sid } } });
    }
  } catch {}
  clearSessionCookies(res);
  res.status(204).end();
});

authRouter.get('/me', requireAuth, (req, res) => {
  res.json({ user: { id: req.user.id, name: req.user.name, email: req.user.email, role: req.user.role } });
});

authRouter.post('/forgot-password', authLimiter, requireCsrf, async (req, res, next) => {
  try {
    const email = z.email().trim().parse(req.body.email).toLowerCase();
    const user = await User.findOne({ email }).select('+passwordResetHash +passwordResetExpiresAt');
    if (user) {
      const token = randomToken(32);
      user.passwordResetHash = sha256(token);
      user.passwordResetExpiresAt = new Date(Date.now() + env.PASSWORD_RESET_TTL_MINUTES * 60000);
      await user.save();
      // TODO: Send token using a verified transactional email provider.
      // Never log or return the token in production.
      if (env.NODE_ENV !== 'production') console.info('DEV password reset token generated for', user.email, token);
    }
    res.json({ message: 'If an account matches that address, reset instructions will be sent.' });
  } catch (e) { next(e); }
});

authRouter.post('/reset-password', authLimiter, requireCsrf, async (req, res, next) => {
  try {
    const data = resetSchema.parse(req.body);
    const user = await User.findOne({
      passwordResetHash: sha256(data.token),
      passwordResetExpiresAt: { $gt: new Date() }
    }).select('+passwordResetHash +passwordResetExpiresAt');
    if (!user) return res.status(400).json({ error: 'Reset link is invalid or expired' });
    user.passwordHash = await argon2.hash(data.password, { type: argon2.argon2id });
    user.passwordResetHash = undefined;
    user.passwordResetExpiresAt = undefined;
    user.refreshSessions = [];
    await user.save();
    clearSessionCookies(res);
    res.json({ message: 'Password updated. Please sign in again.' });
  } catch (e) { next(e); }
});
authRouter.post('/roles',requireAuth,requireRole('admin'),async (_req,res,next)=>{
  try {
      const data= roleSchema.parse(_req.body);
      const role= await Role.findOne({name:data.name});
      if(role) {
        res.status(400).json({message:"Role already exists."})
      }
      const result=await Role.create({
        name:data.name,
        description:data.description,
        summary:data.summary,
        permissions:data.permissions
      });
      
      res.status(201).json({message:"Role create successfully.",item:result})
  } catch(e) { next(e); }
});
authRouter.post(
  "/permissions",
    requireAuth,
    requireRole("admin"),
  async (_req, res, next) => {
    try {
      const data = permissionSchema.parse(_req.body);
      const role = await Permission.findOne({ name: data.name });
      if (role) {
        res.status(400).json({ message: "Permission already exists." });
      }
      const result = await Permission.create({
        name: data.name,
        description: data.description ?? "",
      });
      res.status(201)
        .json({ message: "Permission create successfully.", item: result });
    } catch (e) {
      next(e);
    }
  },
);
export async function getRole() {
   const roles=await Role.find({});
    if(!roles) {
      return [];
    }

   return roles;
}