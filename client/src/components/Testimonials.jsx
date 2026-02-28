import React from "react";

const Testimonials = ({ testimonials }) => {
  return (
    <section id="testimonials" className="container section-gap">
      <div className="section-heading">
        <p>Traveler Stories</p>
        <h2>Experiences shared by our clients</h2>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item) => (
          <article className="testimonial-card" key={item._id || item.name}>
            <div className="avatar" style={{ background: item.avatarColor }}>
              {item.name[0]}
            </div>
            <h3>{item.name}</h3>
            <p className="meta">{item.location}</p>
            <p className="meta">Trip: {item.trip}</p>
            <p>{item.text}</p>
            <small>{"★".repeat(item.rating)}</small>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
