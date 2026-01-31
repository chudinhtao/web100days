import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    authorId: String,
    type: String,

    title: String,
    content: String,

    images: [String],

    location: String,

    activityDate: String,
    tags: [String],

    teamAName: String,
    teamBName: String,
    scoreA: String,
    scoreB: String,
    matchType: String,

    goals: String,
    result: String,

    mode: String,
    racksWon: String,
    racksLost: String,
    note: String,
  },
  { timestamps: true }
);

export default mongoose.model("Activity", activitySchema);
