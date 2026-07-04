import { motion } from "framer-motion";

export default function NewArrival() {
  return (
<motion.section
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={{
    duration: 0.5,
      ease: "easeInOut"
    }} className="new-arrivals-page">

     <motion.div
  className="new-arrivals-hero"
  initial="hidden"
  animate="show"
  variants={{
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2
      }
    }
  }}
>

  <motion.span
    variants={{
      hidden: {
        opacity: 0,
        y: 20
      },
      show: {
        opacity: 1,
        y: 0
      }
    }}
    transition={{ duration: 0.6 }}
  >
    JUST DROPPED
  </motion.span>

  <motion.h1
    variants={{
      hidden: {
        opacity: 0,
        y: 60
      },
      show: {
        opacity: 1,
        y: 0
      }
    }}
    transition={{
      duration: 0.8,
      ease: "easeOut"
    }}
  >
    New
    <br />
    Arrivals
  </motion.h1>

  <motion.p
    variants={{
      hidden: {
        opacity: 0,
        y: 30
      },
      show: {
        opacity: 1,
        y: 0
      }
    }}
    transition={{
      duration: 0.7
    }}
  >
    Discover the latest styles crafted for comfort,
    performance, and everyday confidence.
  </motion.p>

</motion.div>

      <div className="arrival-banner">
        <img src="/collection.jpg" alt="New Arrival Banner" />

        <div className="arrival-banner-content">
          <h2>Summer 2026 Drop</h2>

          <p>
            Fresh designs inspired by modern streetwear culture.
          </p>

          <button>Shop Now</button>
        </div>
      </div>

      <div className="arrival-grid">

        <div className="arrival-card">
          <img src="/hoodie.jpg" alt="Urban Hoodie" />

          <div className="arrival-info">
            <span>NEW</span>
            <h3>Urban Hoodie</h3>
            <p>Premium Fleece Collection</p>
            <strong>$59</strong>
          </div>
        </div>

        <div className="arrival-card">
          <img src="/jacket.jpg" alt="Premium Jacket" />

          <div className="arrival-info">
            <span>HOT</span>
            <h3>Premium Jacket</h3>
            <p>Winter Performance Series</p>
            <strong>$89</strong>
          </div>
        </div>

        <div className="arrival-card">
          <img src="/shirt.jpg" alt="Classic Tee" />

          <div className="arrival-info">
            <span>TRENDING</span>
            <h3>Classic Tee</h3>
            <p>Essential Everyday Wear</p>
            <strong>$29</strong>
          </div>
        </div>

        <div className="arrival-card">
          <img src="/shoes.jpg" alt="Street Sneakers" />

          <div className="arrival-info">
            <span>LIMITED</span>
            <h3>Street Sneakers</h3>
            <p>Performance Collection</p>
            <strong>$99</strong>
          </div>
        </div>

      </div>

     </motion.section>
  );
}