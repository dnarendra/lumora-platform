import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectDatabase() {
  mongoose.set('strictQuery', true);
  try {
    await mongoose.connect(env.MONGODB_URI, {
      autoIndex: !['production'].includes(env.NODE_ENV),
      serverSelectionTimeoutMS: 5000
    });
    console.log("You successfully connected to MongoDB!");
    return mongoose;
  } catch(err) {
    console.dir(err);
  }
}


// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await mongoose.connection.close();
}