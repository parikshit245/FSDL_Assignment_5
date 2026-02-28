import React from "react";

const PackageCard = ({ item, onSelect }) => {
  return (
    <article className="package-card">
      <img src={item.imageUrl} alt={item.title} />
      <div className="package-card-body">
        <div className="chip-row">
          <span>{item.category}</span>
          {item.featured ? <span className="featured-chip">Featured</span> : null}
        </div>

        <h3>{item.title}</h3>
        <p className="destination">
          {item.destination}, {item.country}
        </p>
        <p className="description">{item.description}</p>

        <ul>
          {item.highlights?.slice(0, 3).map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <div className="meta-row">
          <small>{item.durationDays} days</small>
          <small>Group: {item.groupSize}</small>
          <small>Seats left: {item.seatsLeft}</small>
        </div>

        <div className="card-footer">
          <div>
            <strong>${item.price}</strong>
            <p>
              {item.rating} ({item.reviewsCount} reviews)
            </p>
          </div>

          <button type="button" onClick={() => onSelect(item)}>
            Book Consultation
          </button>
        </div>
      </div>
    </article>
  );
};

export default PackageCard;
