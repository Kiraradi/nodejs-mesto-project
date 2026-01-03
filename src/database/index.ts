import mongoose from 'mongoose';
import { configEnv } from '../configEnv';

const connectDB = async (): Promise<void> => {
  const uri = configEnv.SERVER_DATADASE_URL;

  if (!uri) {
    throw new Error('MongoDB URI is not defined');
  }

  mongoose.set('strictQuery', true);

  try {
    await mongoose.connect(uri, {
      autoIndex: true,
      serverSelectionTimeoutMS: 5000,
    });

    console.log('Database connected', mongoose.connection.name);

    mongoose.connection.on('error', (err) => {
      console.error('Database connection error', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('Database disconnected. Attempting to reconnect...');
    });
  } catch (err) {
    console.error('Database connection error', err);
    process.exit(1);
  }
};

export default connectDB;
