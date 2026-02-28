import React, { useState } from "react";
import axios from "axios";
import API_BASE from "../config";

const Footer = ({ setStatusMessage }) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const subscribe = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const { data } = await axios.post(`${API_BASE}/newsletter/subscribe`, { email });
      setStatusMessage(data.message);
      setEmail("");
    } catch (_error) {
      setStatusMessage("Newsletter subscription failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="footer-shell">
      <div className="container footer-grid">
        <section>
          <h3>Wanderly</h3>
          <p>
            Trusted by travelers worldwide for tailor-made holidays, transparent pricing, and
            on-trip support.
          </p>
        </section>

        <section>
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#packages">Packages</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#contact">Contact</a>
        </section>

        <section>
          <h4>Support</h4>
          <p>+91 99887 77665</p>
          <p>hello@wanderly.travel</p>
          <p>Mon-Sat: 9:00 AM - 8:00 PM</p>
        </section>

        <section>
          <h4>Travel Newsletter</h4>
          <form className="newsletter-form" onSubmit={subscribe}>
            <input
              required
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <button type="submit" disabled={loading}>
              {loading ? "Joining..." : "Subscribe"}
            </button>
          </form>
        </section>
      </div>

      <p className="copyright">© {new Date().getFullYear()} Wanderly Travel. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
