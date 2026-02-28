import React from "react";

const Hero = () => {
  return (
    <section id="home" className="hero-shell">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="eyebrow">Custom itineraries | 24x7 support | Visa guidance</p>
          <h1>Craft unforgettable journeys with a real travel partner.</h1>
          <p>
            From quick weekend escapes to luxury international holidays, we design end-to-end
            travel with stays, experiences, and local support included.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#packages">
              Explore Packages
            </a>
            <a className="button ghost" href="#contact">
              Talk To An Expert
            </a>
          </div>
        </div>

        <div className="hero-highlight-card">
          <h3>Trending This Month</h3>
          <p>Japan Sakura Circuits, Swiss Alpine Rail Journeys, and Bali Wellness Retreats.</p>
          <ul>
            <li>Best Price Match</li>
            <li>Flexible Cancellation</li>
            <li>Dedicated Trip Manager</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Hero;
