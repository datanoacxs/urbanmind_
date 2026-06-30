import "./App.css";
import { motion } from "framer-motion";
import { Routes, Route, Link } from "react-router-dom";
import Shop from "./Shop";
import Collections from "./Collections";
import Contact from "./Contact";
import NewArrival from "./NewArrival";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}




function App() {
  return (
  <>
    <motion.nav
      className="navbar"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="logo">UrbanMind</div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/shop">Shop</Link></li>
        <li><Link to="/collections">Collections</Link></li>
        <li><Link to="/new-arrivals">New Arrivals</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      <button className="btn">Get Started</button>
    </motion.nav>

    <Routes>
      {/* HOME PAGE (your existing hero — NO CHANGE) */}
      <Route
        path="/"
        element={
          <section className="hero">

            <motion.div
              className="hero-left"
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <h1>
                Elevate Your
                <br />
                Style.
              </h1>

              <p>
                Discover premium fashion collections
                designed for modern lifestyles.
              </p>

              <div className="hero-buttons">
                <button className="primary-btn">
                  Shop Now
                </button>

                <button className="secondary-btn">
                  New Collection
                </button>
              </div>
            </motion.div>

            <div className="hero-right">

              <motion.div
                className="card card1"
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <img src="/men.jpg" alt="Men" />
              </motion.div>

              <motion.div
                className="card card2"
                animate={{ y: [0, -30, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                <img src="/women.jpg" alt="Women" />
              </motion.div>

              <motion.div
                className="card card3"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <img src="/collection.jpg" alt="Collection" />
              </motion.div>

            </div>

          </section>
        }
      />

      {/* OTHER PAGES */}
      <Route path="/shop" element={<Shop />} />
      <Route path="/collections" element={<Collections />} />
      <Route path="/new-arrivals" element={<NewArrival />} />
      < Route path="/contact" element={<Contact />}/>
    </Routes>

<footer className="footer">

  <div className="footer-glow"></div>

  <div className="footer-content">

    <div className="footer-brand">

      <h2>
        Urban<span>Mind</span>
      </h2>

      <p>
        Elevating modern fashion through premium design,
        innovation, and timeless style.
      </p>

    </div>

    <div className="footer-menu">

      <div>
        <h4>Navigation</h4>
        <a href="#">Home</a>
        <a href="#">Shop</a>
        <a href="#">Collections</a>
        <a href="#">New Arrivals</a>
      </div>

      <div>
        <h4>Company</h4>
        <a href="#">About</a>
        <a href="#">Contact</a>
        <a href="#">Support</a>
        <a href="#">Careers</a>
      </div>

      <div>
        <h4>Social</h4>
        <a href="#">Facebook</a>
        <a href="#">Instagram</a>
        <a href="#">TikTok</a>
        <a href="#">LinkedIn</a>
      </div>

    </div>

  </div>

<section className="featured-section">

  <div className="featured-header">
    <span>FEATURED COLLECTION</span>

    <h2>
      Designed For
      <br />
      Modern Movement.
    </h2>

    <p>
      Discover elevated essentials crafted for performance,
      comfort, and timeless style.
    </p>
  </div>

  <div className="featured-grid">

    <div className="featured-card featured-large">
      <img src="/collection.jpg" alt="Summer Essentials" />

      <div className="featured-overlay">
        <span>NEW COLLECTION</span>
        <h3>Summer Essentials</h3>
        <button>Explore Now</button>
      </div>
    </div>

    <div className="featured-card">
      <img src="/hoodie.jpg" alt="Urban Wear" />

      <div className="featured-overlay">
        <span>BEST SELLER</span>
        <h3>Urban Wear</h3>
        <button>Shop Now</button>
      </div>
    </div>

    <div className="featured-card">
      <img src="/shoes.jpg" alt="Performance Line" />

      <div className="featured-overlay">
        <span>NEW ARRIVAL</span>
        <h3>Performance Line</h3>
        <button>Discover</button>
      </div>
    </div>

  </div>

</section>

  <div className="footer-bottom">

    <p>
      © 2026 Janjan Dayta. All Rights Reserved.
    </p>

    <p>
      Designed & Developed by <strong>Janjan Dayta</strong>
    </p>

  </div>

</footer>

<>
  <ScrollToTop />

  <motion.nav>
    ...
  </motion.nav>

  <Routes>
    ...
  </Routes>

  
  
</>

  </>
);
}

export default App;