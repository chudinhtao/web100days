
import mongoose from "mongoose";
export const connectDB = async () => {
	console.log(process.env.MONGO_URI)
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("connect db success");
  } catch (error) {
    console.log("connect db fail");
    process.exit(1);
  }
};