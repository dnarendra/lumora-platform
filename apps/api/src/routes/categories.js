import { Router } from "express";
import {z} from "zod";
 import { requireAuth, requireRole } from "../middleware/auth.js";
import { Applications, Categories, ColorTemperature, Wattage } from "../models/Categories.js";


export const categoriesRouter= Router();
export const wattageRouter=Router();
export const applicationsRouter=Router();
export const colorTemperatureRouter=Router();

const categoryInput=z.object({
    name:z.string().trim().min(2).max(100),
    description:z.string().max(5000).optional(),
    summary:z.string().min(5).max(500).optional(),
    status:z.boolean().optional(),
    isPublished:z.boolean().optional()
});

const applicationInput = z.object({
  name: z.string().trim().min(2).max(100),
  description: z.string().max(5000).optional(),
  summary: z.string().min(5).max(500).optional(),
  status: z.boolean().optional(),
});

const wattageInput = z.object({
  name: z.string().trim().min(2).max(100),
  description: z.string().max(5000).optional(),
  summary: z.string().min(5).max(500).optional(),
  range:z.object({
    min:z.number().min(1).optional(),
    max:z.number().min(1).optional()
  }),
  measurement:z.string().trim().min(1).optional(),
  status: z.boolean().optional(),
});

const colorTemperatureInput = z.object({
  name: z.string().trim().min(2).max(100),
  range:z.object({
    min:z.number().min(1).optional(),
    max:z.number().min(1).optional()
  }),
  measurement:z.string().trim().min(1).optional(),
  description: z.string().max(5000).optional(),
  summary: z.string().min(5).max(500).optional(),
  status: z.boolean().optional(),
});

categoriesRouter.get("/", async (_req, res, next) => {
  try {
    const categoriesList = await Categories.find({});
    if (!categoriesList) {
      res.status(400).json({ message: "Categories List empty" });
    }
    res.status(200).json({ items: categoriesList });
  } catch (err) {
    next(err);
  }
});
categoriesRouter.post("/", requireAuth ,requireRole('admin'), async (_req, res, next) => {
  try {
    const data = categoryInput.parse(_req.body);
    const category = await Categories.create(data);
    if(!category) {
      res.status(400).json({message:"Error Occured!."})
    }
    res.status(201).json({ message: "Category Added", item: category });
  } catch (e) {
    next(e);
  }
});
wattageRouter.get("/",async (_req,res,next)=>{
  try{
      const wattageList= await Wattage.find({});
      if(!wattageList) {
        res.status(400).json({message:"Wattage list empty."})
      }
      res.status(200).json({items:wattageList});

  }catch(e){ next(e)}
});
wattageRouter.post("/",requireAuth,requireRole('admin'), async (_req,res,next)=>{
  try{
      const data = wattageInput.parse(_req.body);
      const wattage= await Wattage.create(data);
      if(!wattage) {
        res.status(400).json({message:"Error Occured"});
      }
      res.status(201).json({message:"New Wattege added!.",items:wattage});

  }catch(e){ next(e)}
});
colorTemperatureRouter.get("/",async (_req,res,next)=>{
  try{
      const colorTemperature= await ColorTemperature.find({});
      if(!colorTemperature) {
        res.status(400).json({message:"Color Temperature list empty.",items:[]})
      }
      res.status(200).json({items:colorTemperature});
  }catch(e){ next(e)}
});
colorTemperatureRouter.post("/",requireAuth,requireRole('admin'),async (_req,res,next)=>{
  try{
      const data=colorTemperatureInput.parse(_req.body);
      const colorTemperature= await ColorTemperature.create(data);
      if(!colorTemperature) {
        res.status(400).json({message:"Error Occured."});
      }
      res.status(201).json({message:"New Color Temperature added!.",items:colorTemperature});

  }catch(e){ next(e)}
});
applicationsRouter.get("/",async (_req,res,next)=>{
  try{
      const applicationsList= await Applications.find({});
      if(!applicationsList) {
        res.status(400).json({message:"Applications List empty.",items:[]})
      }
      res.status(200).json({items:applicationsList});

  }catch(e){ next(e)}
});
applicationsRouter.post("/",requireAuth,requireRole('admin'),async (_req,res,next)=>{
  try{
      const data=applicationInput.parse(_req.body);
      const applications= await Applications.create(data);
      if(!applications) {
        res.status(400).json({message:"Error Occured."});
      }
      res.status(201).json({message:"New Applications Type added!.",items:applications});

  }catch(e){ next(e)}
});
