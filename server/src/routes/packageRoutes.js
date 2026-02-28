import express from "express";
import {
  createPackage,
  getAllPackages,
  getFeaturedPackages,
  getPackageById,
  seedPackages
} from "../controllers/packageController.js";

const router = express.Router();

router.get("/", getAllPackages);
router.get("/featured/list", getFeaturedPackages);
router.get("/:id", getPackageById);
router.post("/", createPackage);
router.post("/seed/default", seedPackages);

export default router;
