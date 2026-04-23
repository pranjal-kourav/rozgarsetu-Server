import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectMongodb = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error("MONGO_URI is missing in environment variables");
  }

  try {
    await mongoose.connect(uri);
    console.log("Connected to MongoDB with Mongoose!");
  } catch (err) {
    console.error("Connection error:", err.message);
    throw err;
  }
};

export default connectMongodb;