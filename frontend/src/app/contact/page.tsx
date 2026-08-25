import Link from "next/link";
import "./index.css";

export default function ContactPage() {
  return (
    <main className="contact-page">
      <div className="contact-container">
        <div className="contact-heading">
          <span>GET IN TOUCH</span>

          <h1>Contact Us</h1>

          <p>
            Have a question about your trip? We&apos;d love to hear from
            you and help you plan your journey.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-card">
            <h2>Let&apos;s Talk</h2>

            <p>
              Whether you need help choosing a destination or have a
              question about your travel plans, feel free to reach out.
            </p>

            <div className="contact-info">
              <div>
                <strong>Email</strong>
                <span>hello@wanderly.com</span>
              </div>

              <div>
                <strong>Phone</strong>
                <span>+91 98765 43210</span>
              </div>

              <div>
                <strong>Location</strong>
                <span>India</span>
              </div>
            </div>
          </div>

          <div className="contact-card contact-message">
            <h2>Plan Your Journey</h2>

            <p>
              Ready to start planning? Tell us about your trip and our
              team will get in touch with you.
            </p>

            <Link href="/enquiry" className="contact-button">
              Plan Your Trip
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}