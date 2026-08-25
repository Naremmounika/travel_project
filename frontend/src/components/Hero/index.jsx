import Link from "next/link";
import "./index.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <div className="hero-content">
          <p className="hero-subtitle">DISCOVER YOUR NEXT ADVENTURE</p>

          <h1>
            Travel Beyond
            <br />
            The Ordinary
          </h1>

          <p className="hero-description">
            Explore breathtaking destinations, create unforgettable
            memories, and let us help you plan the journey of a lifetime.
          </p>

          <Link href="/enquiry" className="hero-button">
            Start Planning
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;