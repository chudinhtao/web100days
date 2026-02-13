import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    // 1. THÔNG TIN CHUNG (Bài nào cũng phải có)
    authorId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User", 
    },
    type: { 
      type: String, 
      enum: ["football", "billiards"], // Bắt buộc chỉ được điền 1 trong 2 chữ này
    },
    title: { type: String, required: true },
    content: { type: String, required: true },
    images: [{ type: String }],
    location: { type: String },
    activityDate: { type: Date, required: true }, // Chuyển sang kiểu Date
    tags: [{ type: String }],

    // 2. THÔNG TIN RIÊNG BÓNG ĐÁ (Gom thành 1 Object)
    footballDetails: {
      teamAName: { type: String },
      teamBName: { type: String },
      scoreA: { type: Number }, // Chuyển sang Number
      scoreB: { type: Number },
      matchType: { type: String }, // VD: "5v5", "7v7"
      goals: { type: Number, default: 0 }, // Số bàn cá nhân ghi được
      result: { type: String, enum: ["win", "draw", "loss"] }
    },

    // 3. THÔNG TIN RIÊNG BILLIARDS (Gom thành 1 Object)
    billiardsDetails: {
      mode: { type: String }, // VD: "8-ball", "Carom 3 băng"
      racksWon: { type: Number, default: 0 },
      racksLost: { type: Number, default: 0 },
      note: { type: String }
    }
  },
  { timestamps: true }
);

export default mongoose.model("Activity", activitySchema);