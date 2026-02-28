import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema(
  {
    packageId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "TravelPackage",
      required: true
    },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    travelDate: { type: String, required: true },
    travelers: { type: Number, required: true, min: 1 },
    budget: { type: Number, min: 0, default: 0 },
    message: { type: String, default: "", trim: true },
    status: {
      type: String,
      enum: ["new", "in_review", "quoted", "confirmed", "closed"],
      default: "new"
    }
  },
  { timestamps: true }
);

export const Inquiry = mongoose.model("Inquiry", inquirySchema);
