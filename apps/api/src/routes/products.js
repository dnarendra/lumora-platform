import {  Router } from 'express';
import { z } from 'zod';
import { Product } from '../models/Product.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

export const productsRouter = Router();
const productInput = z.object({
  name: z.string().trim().min(2).max(160),
  slug: z.string().regex(/^[a-z0-9-]+$/).max(180),
  sku: z.string().regex(/^[A-Za-z0-9_-]+$/).max(50),
  category: z.enum(['indoor','outdoor','decorative','commercial','smart','industrial']),
  summary: z.string().max(500).optional(),
  description: z.string().max(5000).optional(),
  application:z.string().max(500).optional(),
  specifications: z.object({
    wattage: z.string().max(40).optional(),
    lumens: z.string().max(40).optional(),
    colorTemperature: z.string().max(40).optional(),
    cri: z.string().max(20).optional(),
    ipRating: z.string().max(20).optional(),
    warranty: z.string().max(60).optional()
  }).optional(),
  imageUrl: z.url().max(1000).optional(),
  isPublished: z.boolean().optional()
});

productsRouter.get('/', async (req, res, next) => {
  try {
    const page = Math.max(1, Math.min(1000, Number(req.query.page) || 1));
    const limit = Math.max(1, Math.min(48, Number(req.query.limit) || 12));
    const filter = { isPublished: true };
    if (['indoor','outdoor','decorative','commercial','smart','industrial'].includes(req.query.category)) filter.category = req.query.category;
    if (typeof req.query.q === 'string' && req.query.q.trim()) filter.$text = { $search: req.query.q.trim().slice(0, 80) };
    const [items, total] = await Promise.all([
      Product.find(filter).select('-__v').sort({ createdAt: -1 }).skip((page-1)*limit).limit(limit).lean(),
      Product.countDocuments(filter)
    ]);
    const result =await Product.find({})
    res.json({ items:result, page, limit, total });
  } catch (e) { next(e); }
});

productsRouter.post('/',requireAuth,requireRole('admin'), async (req, res, next) => {
  try { const data = productInput.parse(req.body); const product = await Product.create(data); res.status(201).json({ product }); }
  catch (e) { next(e); }
});
