import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectDatabase() {
  mongoose.set('strictQuery', true);
  await mongoose.connect(env.MONGODB_URI, {
    autoIndex: !['production'].includes(env.NODE_ENV),
    serverSelectionTimeoutMS: 5000
  });
  console.info('MongoDB connected');
}
