import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import API_BASE from "./config";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import FiltersBar from "./components/FiltersBar";
import PackageCard from "./components/PackageCard";
import BookingModal from "./components/BookingModal";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import ContactForm from "./components/ContactForm";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

const initialFilters = {
  search: "",
  category: "All",
  sort: "featured",
  maxPrice: 2500
};

const App = () => {
  const [packages, setPackages] = useState([]);
  const [catalogPackages, setCatalogPackages] = useState([]);
  const [featuredPackages, setFeaturedPackages] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [filters, setFilters] = useState(initialFilters);
  const [statusMessage, setStatusMessage] = useState("");

  const categories = useMemo(() => {
    return [...new Set(catalogPackages.map((item) => item.category))].sort();
  }, [catalogPackages]);

  const loadPackages = async (customFilters = filters) => {
    const params = {
      sort: customFilters.sort,
      maxPrice: customFilters.maxPrice
    };

    if (customFilters.search.trim()) params.search = customFilters.search.trim();
    if (customFilters.category !== "All") params.category = customFilters.category;

    const response = await axios.get(`${API_BASE}/packages`, { params });
    return response.data;
  };

  const refreshPackages = async () => {
    try {
      const data = await loadPackages();
      setPackages(data);
    } catch (_error) {
      setStatusMessage("Could not refresh packages right now.");
    }
  };

  useEffect(() => {
    const boot = async () => {
      try {
        let packagesResponse = await axios.get(`${API_BASE}/packages`);

        if (!packagesResponse.data.length) {
          await axios.post(`${API_BASE}/packages/seed/default`);
          packagesResponse = await axios.get(`${API_BASE}/packages`);
        }

        setCatalogPackages(packagesResponse.data);
        setPackages(packagesResponse.data);

        const featuredResponse = await axios.get(`${API_BASE}/packages/featured/list`);
        setFeaturedPackages(featuredResponse.data);

        let testimonialResponse = await axios.get(`${API_BASE}/testimonials`);
        if (!testimonialResponse.data.length) {
          await axios.post(`${API_BASE}/testimonials/seed/default`);
          testimonialResponse = await axios.get(`${API_BASE}/testimonials`);
        }
        setTestimonials(testimonialResponse.data);
      } catch (_error) {
        setStatusMessage("Could not load website data. Ensure backend and MongoDB are running.");
      } finally {
        setLoading(false);
      }
    };

    boot();
  }, []);

  useEffect(() => {
    if (loading) {
      return;
    }

    const timer = setTimeout(() => {
      refreshPackages();
    }, 300);

    return () => clearTimeout(timer);
  }, [filters.search, filters.category, filters.sort, filters.maxPrice]);

  const handleBooking = async (payload) => {
    await axios.post(`${API_BASE}/inquiries`, payload);
    setSelectedPackage(null);
    setStatusMessage("Inquiry submitted. Our travel consultant will call you soon.");
  };

  return (
    <div className="page-shell">
      <Navbar />
      <Hero />
      <Stats />

      <main>
        <section id="packages" className="container section-gap">
          <div className="section-heading">
            <p>Top Packages</p>
            <h2>Find your perfect holiday</h2>
          </div>

          <FiltersBar
            filters={filters}
            setFilters={setFilters}
            categories={categories}
            refreshPackages={refreshPackages}
          />

          {statusMessage ? <p className="status-msg">{statusMessage}</p> : null}

          {loading ? (
            <p className="status-msg">Loading packages...</p>
          ) : (
            <div className="card-grid">
              {packages.map((item) => (
                <PackageCard key={item._id} item={item} onSelect={setSelectedPackage} />
              ))}
              {!packages.length ? <p className="status-msg">No packages match these filters.</p> : null}
            </div>
          )}
        </section>

        <section className="container section-gap featured-shell">
          <div className="section-heading">
            <p>Featured Picks</p>
            <h2>Handpicked by our destination experts</h2>
          </div>
          <div className="featured-grid">
            {featuredPackages.map((item) => (
              <button key={item._id} type="button" onClick={() => setSelectedPackage(item)}>
                <img src={item.imageUrl} alt={item.title} />
                <div>
                  <h3>{item.title}</h3>
                  <p>
                    {item.destination}, {item.country}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <Services />
        <Testimonials testimonials={testimonials} />
        <FAQ />

        <section id="contact" className="container section-gap contact-shell">
          <div className="section-heading">
            <p>Contact Us</p>
            <h2>Talk to a travel expert today</h2>
          </div>
          <div className="contact-grid">
            <article className="contact-card">
              <h3>Wanderly HQ</h3>
              <p>302, Travel Heights, Jaipur, Rajasthan</p>
              <p>+91 99887 77665</p>
              <p>hello@wanderly.travel</p>
              <p>Average response time: under 30 mins</p>
            </article>
            <ContactForm setStatusMessage={setStatusMessage} />
          </div>
        </section>
      </main>

      <Footer setStatusMessage={setStatusMessage} />

      {selectedPackage ? (
        <BookingModal
          selectedPackage={selectedPackage}
          onClose={() => setSelectedPackage(null)}
          onSubmit={handleBooking}
        />
      ) : null}
    </div>
  );
};

export default App;
