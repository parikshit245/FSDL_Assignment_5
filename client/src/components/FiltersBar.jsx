import React from "react";

const FiltersBar = ({ filters, setFilters, categories, refreshPackages }) => {
  return (
    <section className="filters-shell">
      <input
        type="text"
        placeholder="Search destination, title, or category"
        value={filters.search}
        onChange={(event) => setFilters((prev) => ({ ...prev, search: event.target.value }))}
      />

      <select
        value={filters.category}
        onChange={(event) => setFilters((prev) => ({ ...prev, category: event.target.value }))}
      >
        <option value="All">All Categories</option>
        {categories.map((category) => (
          <option value={category} key={category}>
            {category}
          </option>
        ))}
      </select>

      <select
        value={filters.sort}
        onChange={(event) => setFilters((prev) => ({ ...prev, sort: event.target.value }))}
      >
        <option value="featured">Featured First</option>
        <option value="rating">Highest Rated</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
      </select>

      <label>
        Max Budget: <strong>${filters.maxPrice}</strong>
        <input
          type="range"
          min="400"
          max="2500"
          step="50"
          value={filters.maxPrice}
          onChange={(event) => setFilters((prev) => ({ ...prev, maxPrice: event.target.value }))}
        />
      </label>

      <button type="button" onClick={refreshPackages}>
        Apply Filters
      </button>
    </section>
  );
};

export default FiltersBar;
