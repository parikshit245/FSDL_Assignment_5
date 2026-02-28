import React from "react";

const Services = () => {
  const items = [
    {
      title: "Customized Itineraries",
      text: "Every itinerary is built around your pace, style, and budget."
    },
    {
      title: "Visa & Documentation",
      text: "End-to-end assistance for visa checklists and appointment prep."
    },
    {
      title: "Flight & Hotel Booking",
      text: "Curated options from trusted partners with transparent pricing."
    },
    {
      title: "On-Trip Support",
      text: "24x7 support line for in-trip changes, emergencies, and upgrades."
    }
  ];

  return (
    <section id="services" className="container section-gap">
      <div className="section-heading">
        <p>What We Offer</p>
        <h2>Real agency services, not just package listings</h2>
      </div>
      <div className="services-grid">
        {items.map((item) => (
          <article className="service-card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;
