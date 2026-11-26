import { Router } from 'express';
import { z } from 'zod';
import { Enquiry } from '../models/Enquiry.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { rateLimit } from 'express-rate-limit';

export const enquiriesRouter = Router();
const enquiryLimiter = rateLimit({ windowMs: 60*60*1000, limit: 5, standardHeaders: 'draft-8', legacyHeaders: false });
const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  phone: z.string().max(30).optional(),
  type: z.enum(['product','residential','commercial','dealer','other']),
  message: z.string().trim().min(10).max(4000)
});
enquiriesRouter.post('/', enquiryLimiter, async (req, res, next) => {
  try {
    const data = schema.parse(req.body);
    const enquiry = await Enquiry.create(data);
    res.status(201).json({ message: 'Thank you. Your enquiry has been received.', id: enquiry.id });
  } catch (e) { next(e); }
});
enquiriesRouter.get('/', requireAuth, requireRole('admin'), async (_req, res, next) => {
  try {
    const items = await Enquiry.find().sort({ createdAt: -1 }).limit(200).lean();
    res.json({ items });
  } catch (e) { next(e); }
});
