import mongoose from "mongoose";

const categoriesSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, lowercase: true },
    sku: { type: String, required: true, uppercase: true, unique: true },
    summary: { type: String, required: false, maxlength: 500 },
    description: { type: String, requried: false, maxlength: 5000 },
    status: {
      type: Boolean,
      default: true,
    },
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true, versionKey: false },
);
categoriesSchema.index({ sku: 1, slug: 1, isPublished: 1 });
export const Categories = mongoose.model("Categories", categoriesSchema);
