
import mongoose, { Mongoose } from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/artbucketdb"

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable")
}

const connectDb = async () => {
  const db = await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");
  return db
}

export default connectDb;
