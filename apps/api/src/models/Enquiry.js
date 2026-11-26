import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, lowercase: true, trim: true, maxlength: 254 },
  phone: { type: String, trim: true, maxlength: 30 },
  type: { type: String, enum: ['product','residential','commercial','dealer','other'], required: true },
  message: { type: String, required: true, maxlength: 4000 },
  status: { type: String, enum: ['new','in_progress','closed'], default: 'new' }
}, { timestamps: true, versionKey: false });

export const Enquiry = mongoose.model('Enquiry', enquirySchema);
