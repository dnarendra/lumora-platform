import { verifyAccess } from '../utils/tokens.js';
import { User } from '../models/User.js';

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.lumora_access;
    if (!token) return res.status(401).json({ error: 'Authentication required' });
    const payload = await verifyAccess(token);
    const user = await User.findById(payload.sub).select('_id name email role isActive');
    if (!user || !user.isActive) return res.status(401).json({ error: 'Invalid session' });
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired session' });
  }
}

export const requireRole = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) return res.status(403).json({ error: 'Forbidden' });
  next();
};
