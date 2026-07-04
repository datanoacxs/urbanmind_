import { motion } from "framer-motion";
export default function Collections() {
return (
<motion.section
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={{
    duration: 0.5
  }}
    className="collections-page">

     <motion.div
  className="collections-hero"
  initial={{ opacity: 0, y: 60 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.8,
    ease: "easeOut"
  }}
>
  <motion.span
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{
      delay: 0.2,
      duration: 0.5
    }}
  >
    NEW SEASON
  </motion.span>

  <motion.h1
    initial={{ opacity: 0, y: 30 }}
    animate={{
      opacity: 1,
      y: [0, -5, 0]
    }}
    transition={{
      opacity: { duration: 0.8 },
      y: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }}
  >
    Curated
    <br />
    Collections
  </motion.h1>

  <motion.p
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      delay: 0.6,
      duration: 0.8
    }}
  >
    Explore premium styles crafted for modern lifestyles.
  </motion.p>
</motion.div>

      <div className="featured-banner">
        <img src="/collection.jpg" alt="Featured Collection" />

        <div className="banner-content">
          <h2>Summer Essentials</h2>
          <p>
            Lightweight pieces designed for comfort and performance.
          </p>

          <button>Explore Collection</button>
        </div>
      </div>

      <div className="collection-grid">

        <div className="collection-card">
          <img src="/men.jpg" alt="Men" />

          <div className="card-content">
            <h3>Men</h3>
            <p>Everyday Performance</p>
          </div>
        </div>

        <div className="collection-card">
          <img src="/women.jpg" alt="Women" />

          <div className="card-content">
            <h3>Women</h3>
            <p>Modern Lifestyle</p>
          </div>
        </div>

        <div className="collection-card">
          <img src="/shoes.jpg" alt="Footwear" />

          <div className="card-content">
            <h3>Footwear</h3>
            <p>Built For Motion</p>
          </div>
        </div>

        <div className="collection-card">
          <img src="/collection.jpg" alt="Sportswear" />

          <div className="card-content">
            <h3>Sportswear</h3>
            <p>Train Without Limits</p>
          </div>
        </div>

      </div>

    </motion.section>
  );
}