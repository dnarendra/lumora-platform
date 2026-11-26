import { Router } from "express";
import {z} from "zod";
 import { requireAuth, requireRole } from "../middleware/auth.js";
import { Categories } from "../models/Categories.js";


export const categoryRouter=Router();
const categoryInput=z.object({
    name:z.string().trim().min(2).max(100),
    slug: z.string().regex(/^[a-z0-9-]+$/).max(180),
    sku: z.string().regex(/^[A-Za-z0-9_-]+$/).max(50),
    description:z.string().max(5000).optional(),
    summary:z.string().min(5).max(500).optional(),
    status:z.boolean().optional(),
    isPublished:z.boolean().optional()
})

categoryRouter.get('/category/all',async(_req,res,next)=>{
    try {
        const categoriesList=await Categories.find({});
        if(categoriesList) {
            res.status(200).json({ items: categoriesList });
        }
        res.status(400).json({message:"Error Occured"});
    } catch(err) {
        next(err);
    }
});
categoryRouter.post('/category/add',async (_req,res,next)=>{
    try {
        const data=categoryInput.parse(_req.body);
        const category=categoryInput.create(data);
        res.status(201).json({message:"Category Added",item:category})
    } catch(e) {
        next(e);
    }
})