import React from "react";

const FAQ = () => {
  const faqs = [
    {
      q: "Can I customize any package?",
      a: "Yes, every package can be customized for dates, hotels, activities, and transfers."
    },
    {
      q: "Do you help with visas?",
      a: "Yes, we provide document checklists and full visa assistance for major destinations."
    },
    {
      q: "How does payment work?",
      a: "You can block your trip with a booking amount and pay the balance as per itinerary timeline."
    }
  ];

  return (
    <section id="faq" className="container section-gap">
      <div className="section-heading">
        <p>FAQ</p>
        <h2>Answers before you book</h2>
      </div>
      <div className="faq-grid">
        {faqs.map((item) => (
          <article className="faq-card" key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
