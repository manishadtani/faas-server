import mongoose from 'mongoose';

const MONGO_URI = "mongodb+srv://prathammeena1:Yash123@1stdb.pyjlp6k.mongodb.net/Faas2?retryWrites=true&w=majority&appName=1stDB";

export const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};