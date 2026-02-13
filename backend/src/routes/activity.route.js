import express from "express";
import {
  createActivity,
  getActivities,
  updateActivity,
  deleteActivity,
  getActivityById,
} from "../controllers/ActivityController.js";
import upload from "../middleware/upload.middleware.js"; // thêm dòng này

const router = express.Router();

router.get("/", getActivities);
router.get("/:id", getActivityById);
router.post("/",  upload.array('images', 10), createActivity);
router.put("/:id",  upload.array('images', 10),updateActivity);
router.delete("/:id", deleteActivity);

export default router;
