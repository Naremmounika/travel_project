import Link from "next/link";
import "./index.css";

const DestinationCard = ({ destination }) => {
  return (
    <article className="destination-card">
      <div className="destination-image-wrapper">
        <img
          src={destination.image}
          alt={destination.name}
          className="destination-image"
        />
      </div>

      <div className="destination-content">
        <span className="destination-country">
          {destination.country}
        </span>

        <h3>{destination.name}</h3>

        <p>{destination.description}</p>

        <div className="destination-footer">
          <span className="destination-price">
            From ₹{destination.price.toLocaleString()}
          </span>

          <Link href="/enquiry" className="destination-link">
            Explore →
          </Link>
        </div>
      </div>
    </article>
  );
};

export default DestinationCard;