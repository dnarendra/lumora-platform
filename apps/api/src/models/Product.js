import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 160 },
  slug: { type: String, required: true, unique: true, lowercase: true },
  sku: { type: String, required: true, unique: true, uppercase: true },
  category: { type: String, enum: ['indoor','outdoor','decorative','commercial','smart','industrial'], required: true },
  summary: { type: String, required: true, maxlength: 500 },
  description: { type: String, maxlength: 5000, default: '' },
  specifications: {
    wattage: { type: String, maxlength: 40 },
    lumens: { type: String, maxlength: 40 },
    colorTemperature: { type: String, maxlength: 40 },
    cri: { type: String, maxlength: 20 },
    ipRating: { type: String, maxlength: 20 },
    warranty: { type: String, maxlength: 60 }
  },
  imageUrl: { type: String, maxlength: 1000 },
  isPublished: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

productSchema.index({ category: 1, isPublished: 1 });
productSchema.index({ name: 'text', summary: 'text', sku: 'text' });
export const Product = mongoose.model('Product', productSchema);
