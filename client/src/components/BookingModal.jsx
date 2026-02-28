import React, { useState } from "react";

const BookingModal = ({ selectedPackage, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    travelDate: "",
    travelers: 2,
    budget: selectedPackage.price,
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await onSubmit({
        packageId: selectedPackage._id,
        ...formData,
        travelers: Number(formData.travelers),
        budget: Number(formData.budget)
      });
    } catch (_error) {
      setError("Failed to submit inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-panel">
        <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
          x
        </button>

        <h3>{selectedPackage.title}</h3>
        <p className="modal-subtitle">
          {selectedPackage.destination}, {selectedPackage.country} | From ${selectedPackage.price}
        </p>

        <form onSubmit={handleSubmit} className="booking-form">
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
            name="phone"
            placeholder="Phone number"
            value={formData.phone}
            onChange={handleChange}
          />
          <input
            required
            type="date"
            name="travelDate"
            value={formData.travelDate}
            onChange={handleChange}
          />
          <div className="split-row">
            <input
              required
              type="number"
              min="1"
              name="travelers"
              placeholder="Travelers"
              value={formData.travelers}
              onChange={handleChange}
            />
            <input
              required
              type="number"
              min="0"
              name="budget"
              placeholder="Approx budget"
              value={formData.budget}
              onChange={handleChange}
            />
          </div>

          <textarea
            name="message"
            rows="3"
            placeholder="Any preferences (flights, stay type, meals, activities)?"
            value={formData.message}
            onChange={handleChange}
          />

          {error ? <p className="form-error">{error}</p> : null}

          <button type="submit" disabled={submitting}>
            {submitting ? "Submitting..." : "Request Callback"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
