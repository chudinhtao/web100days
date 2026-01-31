import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { connectDB } from "./config/db.js";
import userRoutes from "./routes/user.route.js";
import activityRoutes from "./routes/activity.route.js";
dotenv.config();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();
const app=express();
app.use(cors());
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/activities", activityRoutes);
app.get("/api/health", (req, res) => {
  res.json({ status: "OK" });
});
	console.log('production')

if (process.env.NODE_ENV === "production") {
	console.log('production1')
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.use((req, res) => {
    res.sendFile(
      path.join(__dirname, "../frontend/dist/index.html")
    );
  });
}
connectDB().then(()=>{
	app.listen(PORT,()=>{
	console.log("run serve done")
})
});
