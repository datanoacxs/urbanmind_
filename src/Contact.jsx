import { motion } from "framer-motion";

export default function Contact() {
  return (
<motion.section
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
    transition={{
      duration: 0.5,
      ease: "easeInOut"
    }}className="contact-page">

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

    </motion.section>
  );
}