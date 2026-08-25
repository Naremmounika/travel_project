import "./index.css";

export default function AboutPage() {
  return (
    <main className="about-page">
      <div className="about-container">

        {/* Hero */}
        <section className="about-heading">
          <span>ABOUT TRAVEL UNBOUNDED</span>

          <h1>Travel Made Meaningful</h1>

          <p>
            We believe travel is more than visiting a destination.
            It is about discovering new cultures, meeting people,
            and creating experiences that stay with you.
          </p>
        </section>

        {/* Company Story */}
        <section className="about-story">
          <div className="about-section-title">
            <span>OUR STORY</span>
            <h2>Travel Beyond Boundaries</h2>
          </div>

          <div className="about-story-content">
            <p>
              Travel Unbounded is an experiential travel company focused
              on creating meaningful journeys for travelers. We help
              people discover destinations through thoughtfully planned
              experiences that combine culture, adventure, and comfort.
            </p>

            <p>
              From exploring the landscapes of India to discovering
              international destinations, our goal is to make travel
              planning simple while helping travelers experience
              something truly memorable.
            </p>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="why-us">
          <div className="about-section-title">
            <span>WHY CHOOSE US</span>
            <h2>Why Travel With Us?</h2>
          </div>

          <div className="about-content">
            <div className="about-card">
              <div className="about-card-icon">✦</div>
              <h3>Thoughtful Experiences</h3>
              <p>
                We focus on experiences that allow you to discover
                destinations, cultures, and people in a meaningful way.
              </p>
            </div>

            <div className="about-card">
              <div className="about-card-icon">✓</div>
              <h3>Personalized Planning</h3>
              <p>
                Every traveler is different. We help create journeys
                based on your interests, preferences, and travel plans.
              </p>
            </div>

            <div className="about-card">
              <div className="about-card-icon">♥</div>
              <h3>Travel With Confidence</h3>
              <p>
                From the first enquiry to planning your journey,
                our team is here to make your travel experience easier.
              </p>
            </div>
          </div>
        </section>

        {/* Office Locations */}
        <section className="locations">
          <div className="about-section-title">
            <span>OUR LOCATIONS</span>
            <h2>Where You Can Find Us</h2>
          </div>

          <div className="location-grid">

            <div className="location-card">
              <h3>Bengaluru</h3>
              <p>
                541, 7th Main Rd, HAL 2nd Stage
                <br />
                Indiranagar, Bengaluru - 560008
              </p>
            </div>

            <div className="location-card">
              <h3>Kochi</h3>
              <p>
                LR Towers, S Janatha Road
                <br />
                Palavivatton, Kochi - 682025
              </p>
            </div>

            <div className="location-card">
              <h3>Nairobi</h3>
              <p>
                Westpark Towers, Muthithi Road
                <br />
                Nairobi, P.O. Box 6950
                <br />
                Postal Code 00100
              </p>
            </div>

          </div>
        </section>

        {/* CTA */}
        <section className="about-cta">
          <h2>Ready to Start Your Journey?</h2>

          <p>
            Tell us where you want to go and let us help you plan
            an unforgettable experience.
          </p>

          <a href="/enquiry" className="about-cta-button">
            Plan Your Trip
          </a>
        </section>

      </div>
    </main>
  );
}