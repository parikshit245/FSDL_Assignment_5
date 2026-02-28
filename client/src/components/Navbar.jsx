import React from "react";

const Navbar = () => {
  return (
    <header className="navbar-shell">
      <div className="container navbar">
        <a className="brand" href="#home">
          <span className="brand-mark">W</span>
          <span>
            Wanderly
            <small>Premium Travel Agency</small>
          </span>
        </a>

        <nav className="nav-links">
          <a href="#packages">Packages</a>
          <a href="#services">Services</a>
          <a href="#testimonials">Reviews</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="nav-cta" href="#packages">
          Plan My Trip
        </a>
      </div>
    </header>
  );
};

export default Navbar;
