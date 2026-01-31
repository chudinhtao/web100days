import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    password: String,
    role: String, // user | admin
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("User", userSchema);
