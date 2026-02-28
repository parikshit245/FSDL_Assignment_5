import { Inquiry } from "../models/Inquiry.js";
import { TravelPackage } from "../models/Package.js";

export const createInquiry = async (req, res, next) => {
  try {
    const { packageId, fullName, email, phone, travelDate, travelers, budget, message } = req.body;

    const selectedPackage = await TravelPackage.findById(packageId);

    if (!selectedPackage) {
      return res.status(404).json({ message: "Selected package was not found" });
    }

    const inquiry = await Inquiry.create({
      packageId,
      fullName,
      email,
      phone,
      travelDate,
      travelers,
      budget,
      message
    });

    return res.status(201).json({
      message: "Inquiry submitted successfully",
      inquiry
    });
  } catch (error) {
    return next(error);
  }
};

export const getInquiries = async (req, res, next) => {
  try {
    const { status } = req.query;
    const query = status ? { status } : {};

    const inquiries = await Inquiry.find(query)
      .populate("packageId", "title destination country price")
      .sort({ createdAt: -1 });

    return res.json(inquiries);
  } catch (error) {
    return next(error);
  }
};

export const updateInquiryStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const inquiry = await Inquiry.findByIdAndUpdate(id, { status }, { new: true, runValidators: true });

    if (!inquiry) {
      return res.status(404).json({ message: "Inquiry not found" });
    }

    return res.json(inquiry);
  } catch (error) {
    return next(error);
  }
};
