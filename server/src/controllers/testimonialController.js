import { Testimonial } from "../models/Testimonial.js";

const defaultTestimonials = [
  {
    name: "Aarav Mehta",
    location: "Mumbai, India",
    rating: 5,
    trip: "Swiss Alpine Panorama",
    text: "Everything was planned down to the minute and still felt flexible. Stunning experience.",
    avatarColor: "#116466"
  },
  {
    name: "Sana Rahman",
    location: "Bangalore, India",
    rating: 5,
    trip: "Bali Bliss Escape",
    text: "The villa, transfers, local guides, and support were all flawless throughout the trip.",
    avatarColor: "#2f4858"
  },
  {
    name: "Karan Khanna",
    location: "Delhi, India",
    rating: 4,
    trip: "Tokyo Culture Sprint",
    text: "Great pace, excellent itinerary, and very responsive team for all on-trip adjustments.",
    avatarColor: "#33658a"
  }
];

export const getTestimonials = async (_req, res, next) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    return res.json(testimonials);
  } catch (error) {
    return next(error);
  }
};

export const seedTestimonials = async (_req, res, next) => {
  try {
    const count = await Testimonial.countDocuments();

    if (count > 0) {
      return res.status(200).json({ message: "Testimonials already available" });
    }

    const inserted = await Testimonial.insertMany(defaultTestimonials);
    return res.status(201).json({ message: "Testimonials seeded", inserted: inserted.length });
  } catch (error) {
    return next(error);
  }
};
