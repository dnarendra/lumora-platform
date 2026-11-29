import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 160 },
    slug: { type: String, required: true, unique: true, lowercase: true },
    sku: { type: String, required: true, unique: true, uppercase: true },
    application: { type: String, required: true, uppercase: true },
    category: {
      type: String,
      enum: [
        "indoor",
        "outdoor",
        "decorative",
        "commercial",
        "smart",
        "industrial",
      ],
      required: true,
      lowercase: true,
    },
    summary: { type: String, required: false, maxlength: 500, default: "" },
    description: { type: String, maxlength: 5000, default: "" },
    specifications: {
      wattage: { type: String, maxlength: 40, default: "" },
      lumens: { type: String, maxlength: 40, default: "" },
      colorTemperature: { type: String, maxlength: 40, default: "" },
      cri: { type: String, maxlength: 20, default: "" },
      ipRating: { type: String, maxlength: 20, default: "" },
      warranty: { type: String, maxlength: 60, default: "" },
      cct: { type: String, maxlength: 60, default: "" }
    },
    features: { type: String, required: false, maxlength: 5000, default: "" },
    imageUrl: { type: String, maxlength: 1000, default: "" },
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true, versionKey: false },
);

productSchema.index({ category: 1, isPublished: 1 });
productSchema.index({ name: 'text', summary: 'text', sku: 'text' });
export const Product = mongoose.model('Product', productSchema);
