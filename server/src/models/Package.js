import mongoose from "mongoose";

const packageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, unique: true },
    destination: { type: String, required: true, trim: true, index: true },
    country: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["Beach", "City", "Adventure", "Culture", "Luxury", "Nature"]
    },
    durationDays: { type: Number, required: true, min: 1 },
    groupSize: { type: String, default: "2-8" },
    price: { type: Number, required: true, min: 0, index: true },
    rating: { type: Number, min: 1, max: 5, default: 4.5 },
    reviewsCount: { type: Number, min: 0, default: 0 },
    imageUrl: { type: String, required: true },
    gallery: [{ type: String }],
    description: { type: String, required: true },
    highlights: [{ type: String, trim: true }],
    includes: [{ type: String, trim: true }],
    isPopular: { type: Boolean, default: false },
    featured: { type: Boolean, default: false },
    seatsLeft: { type: Number, min: 0, default: 12 }
  },
  { timestamps: true }
);

packageSchema.index({ title: "text", destination: "text", country: "text", category: "text" });

export const TravelPackage = mongoose.model("TravelPackage", packageSchema);
