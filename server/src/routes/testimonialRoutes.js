import express from "express";
import { getTestimonials, seedTestimonials } from "../controllers/testimonialController.js";

const router = express.Router();

router.get("/", getTestimonials);
router.post("/seed/default", seedTestimonials);

export default router;
