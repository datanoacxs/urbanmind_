export default function Contact() {
  return (
    <section className="contact-page">

      <div className="contact-hero">
        <span>GET IN TOUCH</span>

        <h1>
          Let's Build
          <br />
          Something Great
        </h1>

        <p>
          Have questions, ideas, or collaboration opportunities?
          We'd love to hear from you.
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <div className="info-card">
            <h3>Email</h3>
            <p>hello@urbanmind.com</p>
          </div>

          <div className="info-card">
            <h3>Phone</h3>
            <p>+63 912 345 6789</p>
          </div>

          <div className="info-card">
            <h3>Location</h3>
            <p>Legazpi City, Philippines</p>
          </div>

        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <input
            type="text"
            placeholder="Subject"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}