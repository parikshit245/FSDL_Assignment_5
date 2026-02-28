import React, { useState } from "react";
import axios from "axios";
import API_BASE from "../config";

const ContactForm = ({ setStatusMessage }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value
    }));
  };

  const submitForm = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const { data } = await axios.post(`${API_BASE}/contact`, formData);
      setStatusMessage(data.message);
      setFormData({ fullName: "", email: "", subject: "", message: "" });
    } catch (_error) {
      setStatusMessage("Could not send your message right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={submitForm}>
      <input
        required
        name="fullName"
        placeholder="Full name"
        value={formData.fullName}
        onChange={handleChange}
      />
      <input
        required
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />
      <input
        required
        name="subject"
        placeholder="Subject"
        value={formData.subject}
        onChange={handleChange}
      />
      <textarea
        required
        name="message"
        rows="4"
        placeholder="How can we help you?"
        value={formData.message}
        onChange={handleChange}
      />
      <button type="submit" disabled={loading}>
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
};

export default ContactForm;
