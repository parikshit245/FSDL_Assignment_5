import React from "react";

const Stats = () => {
  const statItems = [
    { value: "12K+", label: "Trips Planned" },
    { value: "4.8/5", label: "Average Rating" },
    { value: "55+", label: "Global Destinations" },
    { value: "24x7", label: "Traveler Support" }
  ];

  return (
    <section className="container stats-grid">
      {statItems.map((item) => (
        <article className="stat-card" key={item.label}>
          <h3>{item.value}</h3>
          <p>{item.label}</p>
        </article>
      ))}
    </section>
  );
};

export default Stats;
