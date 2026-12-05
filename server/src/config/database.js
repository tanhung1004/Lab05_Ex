import mongoose from 'mongoose';

export async function connectDatabase(uri = process.env.MONGODB_URI) {
  if (!uri) {
    console.info('MONGODB_URI is not set; database routes are unavailable.');
    return false;
  }

  await mongoose.connect(uri);
  console.info('Connected to MongoDB.');
  return true;
}
