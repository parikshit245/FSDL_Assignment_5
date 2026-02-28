import { ContactMessage } from "../models/ContactMessage.js";

export const createContactMessage = async (req, res, next) => {
  try {
    const { fullName, email, subject, message } = req.body;

    const savedMessage = await ContactMessage.create({
      fullName,
      email,
      subject,
      message
    });

    return res.status(201).json({
      message: "Your message has been sent. We will respond within 24 hours.",
      contactMessage: savedMessage
    });
  } catch (error) {
    return next(error);
  }
};
