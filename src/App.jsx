import "./App.css";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Routes,
  Route,
  NavLink,
  useLocation
} from "react-router-dom";

import Shop from "./Shop";
import Collections from "./Collections";
import Contact from "./Contact";
import NewArrival from "./NewArrival";
import { AnimatePresence } from "framer-motion";


function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}




function App() {

 const location = useLocation();

 const [scrolled, setScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 50);
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);
 
  return (
 
 <>
    <motion.nav
  className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}
  initial={{ y: -50, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.8 }}
>
    
      <div className="logo">UrbanMind</div>

<ul className="nav-links">
  <li>
    <NavLink
      to="/"
      className={({ isActive }) =>
        isActive ? "nav-active" : ""
      }
    >
      Home
    </NavLink>
  </li>

  <li>
    <NavLink
      to="/shop"
      className={({ isActive }) =>
        isActive ? "nav-active" : ""
      }
    >
      Shop
    </NavLink>
  </li>

  <li>
    <NavLink
      to="/collections"
      className={({ isActive }) =>
        isActive ? "nav-active" : ""
      }
    >
      Collections
    </NavLink>
  </li>

  <li>
    <NavLink
      to="/new-arrivals"
      className={({ isActive }) =>
        isActive ? "nav-active" : ""
      }
    >
      New Arrivals
    </NavLink>
  </li>

  <li>
    <NavLink
      to="/contact"
      className={({ isActive }) =>
        isActive ? "nav-active" : ""
      }
    >
      Contact
    </NavLink>
  </li>
</ul>

      <button className="btn">Get Started</button>
    </motion.nav>

  <AnimatePresence mode="wait">

  <Routes location={location} key={location.pathname}>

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

    <Route path="/shop" element={<Shop />} />
    <Route path="/collections" element={<Collections />} />
    <Route path="/new-arrivals" element={<NewArrival />} />
    <Route path="/contact" element={<Contact />} />

  </Routes>

</AnimatePresence>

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

{location.pathname === "/" && (

<section className="featured-section">


<motion.div
  className="featured-header"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: false, amount: 0.3 }}
  transition={{ duration: 0.8 }}
>

  <motion.span
    initial={{ opacity: 0, letterSpacing: "20px" }}
    whileInView={{ opacity: 1, letterSpacing: "3px" }}
    transition={{ duration: 1 }}
  >
    FEATURED COLLECTION
  </motion.span>

  <motion.h2
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, delay: 0.2 }}
  >
    Designed For
    <br />
    Modern Movement.
  </motion.h2>

  <motion.p
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, delay: 0.4 }}
  >
    Discover elevated essentials crafted for performance,
    comfort, and timeless style.
  </motion.p>

</motion.div>


  <div className="featured-grid">

    <motion.div
  className="featured-card featured-large"
  initial={{ opacity: 0, scale: 0.9 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: false }}
  transition={{ duration: 0.8 }}
>
      <img src="/collection.jpg" alt="Summer Essentials" />

      <div className="featured-overlay">
        <span>NEW COLLECTION</span>
        <h3>Summer Essentials</h3>
        <button>Explore Now</button>
      </div>
  </motion.div>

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
)}

  <div className="footer-bottom">

    <p>
      © 2026 Janjan Dayta. All Rights Reserved.
    </p>

    <p>
      Designed & Developed by <strong>Janjan Dayta</strong>
    </p>

  </div>

</footer>


  </>
);
}

export default App;