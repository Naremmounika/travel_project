import DestinationCard from "../../components/DestinationCard";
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
  {
    name: "Rajasthan",
    country: "India",
    price: 17999,
    description:
      "Experience royal palaces, magnificent forts, colorful markets, and desert landscapes.",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Kashmir",
    country: "India",
    price: 19999,
    description:
      "Explore breathtaking valleys, snow-covered mountains, peaceful lakes, and scenic landscapes.",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Andaman",
    country: "India",
    price: 22999,
    description:
      "Discover crystal-clear waters, beautiful islands, coral reefs, and unforgettable beaches.",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80",
  },
];

export default function DestinationsPage() {
  return (
    <main className="destinations-page">
      <section className="destinations-header">
        <span>EXPLORE</span>

        <h1>Discover Your Next Destination</h1>

        <p>
          Explore beautiful destinations across India and find the
          perfect place for your next adventure.
        </p>
      </section>

      <section className="destinations-container">
        <div className="destinations-grid">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.name}
              destination={destination}
            />
          ))}
        </div>
      </section>
    </main>
  );
}