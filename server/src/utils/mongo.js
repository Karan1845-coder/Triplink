import mongoose from 'mongoose';

export async function connectMongo() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/triplink';
  mongoose.set('strictQuery', true);
  try {
    await mongoose.connect(mongoUri, {
      autoIndex: true,
    });
    return mongoose.connection;
  } catch (err) {
    console.warn('[Mongo] Failed to connect, continuing without DB. Set MONGO_URI to enable.');
    return null;
  }
}
