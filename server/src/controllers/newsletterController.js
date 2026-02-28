import { NewsletterSubscription } from "../models/NewsletterSubscription.js";

export const subscribeNewsletter = async (req, res, next) => {
  try {
    const { email } = req.body;

    const existing = await NewsletterSubscription.findOne({ email });
    if (existing) {
      return res.status(200).json({ message: "Email already subscribed." });
    }

    await NewsletterSubscription.create({ email, source: "website-footer" });
    return res.status(201).json({ message: "Subscribed successfully." });
  } catch (error) {
    return next(error);
  }
};
