import DestinationCard from "../DestinationCard";
import "./index.css";

const destinations = [
  {
    name: "Kerala",
    country: "India",
    price: 12999,
    description:
      "Relax among peaceful backwaters, lush landscapes, and beautiful coastal towns.",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Himachal Pradesh",
    country: "India",
    price: 15999,
    description:
      "Discover majestic mountains, peaceful valleys, and unforgettable Himalayan views.",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Goa",
    country: "India",
    price: 10999,
    description:
      "Enjoy sunny beaches, vibrant culture, delicious food, and laid-back coastal life.",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
  },
];

const FeaturedDestinations = () => {
  return (
    <section className="featured-destinations">
      <div className="featured-container">
        <div className="featured-heading">
          <span>EXPLORE</span>

          <h2>Featured Destinations</h2>

          <p>
            From peaceful escapes to breathtaking adventures, discover
            destinations worth experiencing.
          </p>
        </div>

        <div className="destination-grid">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.name}
              destination={destination}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestinations;