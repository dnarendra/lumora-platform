import mongoose from "mongoose";

const categoriesSchema = new mongoose.Schema({
    name: { type: String, required: true, unique:true, trim: true, maxlength: 200,lowercase:true },
    summary: { type: String, required: false, maxlength: 500 },
    description: { type: String, requried: false, maxlength: 5000 },
    status: { type: Boolean, requried:false,default: true }
  },
  { timestamps: true, versionKey: false },
);
const applicationSchema=new mongoose.Schema({
    name: { type: String, required: true, unique:true, trim: true, maxlength: 50,lowercase:true },
    summary: { type: String, required: false, maxlength: 500 },
    description: { type: String, requried: false, maxlength: 5000 },
    status: {  type: Boolean,requried:false,default: true}
  },
  { timestamps: true, versionKey: false }
)
const colorTemperatureSchema=new mongoose.Schema({
    name: { type: String, required: true, unique:true, trim: true, maxlength: 50,lowercase:true },
    summary: { type: String, required: false, maxlength: 500 },
    range:{
      min:{type:Number,required:false},
      max:{type:Number,required:false}
    },
    measurement:{type:String,maxlength:10,default:"K",lowercase:true},
    description: { type: String, requried: false, maxlength: 5000 },
    status: {  type: Boolean,requried:false,default: true},
  },
  { timestamps: true, versionKey: false }
)
const wattageSchema=new mongoose.Schema({
    name: { type: String, required: true, unique:true, trim: true, maxlength: 50,lowercase:true },
    range:{
      min:{type:Number,requried:false},
      max:{type:Number,required:false}
    },
    measurement:{type:String,maxlength:10,default:"W",lowercase:true},
    summary: { type: String, required: false, maxlength: 500 },
    description: { type: String, requried: false, maxlength: 5000 },
    status: {  type: Boolean,requried:false,default: true},
  },
  { timestamps: true, versionKey: false }
);

export const Categories = mongoose.model("Categories", categoriesSchema);
export const Applications = mongoose.model("Applications", applicationSchema);
export const Wattage = mongoose.model("Wattage",wattageSchema);
export const ColorTemperature = mongoose.model("ColorTemperature", colorTemperatureSchema);