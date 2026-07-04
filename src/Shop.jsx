import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { motion } from "framer-motion";
import { FaMoneyBillWave } from "react-icons/fa";
import { MdPayment } from "react-icons/md";
import { BsWallet2 } from "react-icons/bs";
const products = [
  {
    id: 1,
    badge: "BEST SELLER",
    category: "MEN'S LIFESTYLE",
    name: "Urban Hoodie",
    price: 59,
    reviews: 124,
    image: "/hoodie.jpg",
    description:
      "Soft heavyweight fleece designed for all-day comfort."
  },

  {
    id: 2,
    badge: "NEW RELEASE",
    category: "WINTER COLLECTION",
    name: "Premium Jacket",
    price: 89,
    reviews: 98,
    image: "/jacket.jpg",
    description:
      "Built for warmth, movement and premium style."
  },

  {
    id: 3,
    badge: "TRENDING",
    category: "EVERYDAY ESSENTIAL",
    name: "Classic Tee",
    price: 29,
    reviews: 212,
    image: "/shirt.jpg",
    description:
      "Lightweight comfort with a timeless silhouette."
  },

  {
    id: 4,
    badge: "LIMITED",
    category: "PERFORMANCE SERIES",
    name: "Street Sneakers",
    price: 99,
    reviews: 305,
    image: "/shoes.jpg",
    description:
      "Responsive cushioning for everyday movement."
  }
];

export default function Shop() {
 const [selectedMethod, setSelectedMethod] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const updateQuantity = (id, newQuantity) => {
  setCart(
    cart.map(item =>
      item.id === id
        ? { ...item, quantity: newQuantity }
        : item
    )
  );
};
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [priceFilter, setPriceFilter] = useState("all");
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const [quantity, setQuantity] = useState(1);

  const stock = 3;

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    const matchesPrice =
      priceFilter === "all" ||
      (priceFilter === "under50" && product.price < 50) ||
      (priceFilter === "50to80" &&
        product.price >= 50 &&
        product.price <= 80) ||
      (priceFilter === "80plus" && product.price > 80);

const handlePlaceOrder = () => {
  alert(`Order placed using ${paymentMethod}`);

  setCheckoutOpen(false);
  setCart([]);
  setPaymentMethod("");
};

    return matchesSearch && matchesPrice;
  });
<select
  value={priceFilter}
  onChange={(e) => setPriceFilter(e.target.value)}
  className="price-filter"
>
  <option value="all">All Prices</option>
  <option value="under50">Under $50</option>
  <option value="50to80">$50 - $80</option>
  <option value="80plus">Above $80</option>
</select>

const recommendations = products.slice(0, 2);
return (
<motion.section
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={{
    duration: 0.5,
      ease: "easeInOut"
    }}>

      <div
        className="cart-counter"
        onClick={() => setCartOpen(true)}
      >
        🛒 {cart.length}
      </div>

      <div className="shop-hero">

        <motion.div
  className="shop-hero-content"
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 1,
    ease: "easeOut"
  }}
>

          <span className="shop-tag">
            NEW SEASON
          </span>

        <motion.h1
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{
    duration: 0.8,
    delay: 0.2
  }}
>
  Move Beyond
  <br />
  Limits.
</motion.h1>

          <p>
            Premium apparel engineered for performance,
            comfort, and everyday lifestyle.
          </p>


        </motion.div>

      </div>

      <div className="section-header">

<div className="featured-badge">
  Featured Collection
</div>

        <p>
          Curated essentials crafted for style, comfort, and everyday performance.
        </p>

      </div>

<div className="search-container">

  <svg
    className="search-svg"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>

  <input
    type="text"
    placeholder="Search products..."
    value={search}
    onChange={(e)=>setSearch(e.target.value)}
    className="search-input"
  />

</div>

<div className="products-grid">

{filteredProducts.length > 0 ? (

filteredProducts.map((product) => (

  <motion.div
    key={product.id}
    className="product-card"
  whileHover={{
    y: -10,
    scale: 1.03
  }}
  transition={{
    duration: 0.3
  }}
><motion.div
  initial={{
    opacity: 0,
    y: 60
  }}
  whileInView={{
    opacity: 1,
    y: 0
  }}
  viewport={{
    once: true
  }}
  transition={{
    duration: 0.6
  }}
>

            <div className="product-badge">
              {product.badge}
            </div>

            <div className="product-image">

              <img
                src={product.image}
                alt={product.name}
              />



              <div className="product-overlay">

                <button
                  onClick={() =>
                    setSelectedProduct(product)
                  }
                >
                  Quick View
                </button>

              </div>

            </div>

            <div className="product-info">

              <span className="product-category">
                {product.category}
              </span>

              <h3>{product.name}</h3>

              <p>{product.description}</p>

              <div className="product-colors">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="product-bottom">

                <div>

                  <div className="rating">
                    ★★★★★
                  </div>

                  <span className="reviews">
                    ({product.reviews} Reviews)
                  </span>

                </div>

                <div className="price">
                  ${product.price}
                </div>

              </div>

            </div>

          </motion.div>
 </motion.div>
        ))

) : (

  
  <div className="no-results">

<div className="no-results-icon">
  <FiSearch
    size={40}
    color="#000000"
    style={{
      display: "block"
    }}
  />
</div>
    <h2>No Product Found</h2>

    <p>
      We couldn't find
      <span className="search-keyword">
        "{search}"
      </span>
    </p>

    <div className="recommend-title">
      You Might Like These
    </div>

    <div className="recommend-grid">

      {recommendations.map((item) => (

        <div
          key={item.id}
          className="recommend-card"
          onClick={() => setSelectedProduct(item)}
        >

          <div className="recommend-image">

            <img
              src={item.image}
              alt={item.name}
            />

          </div>

          <div className="recommend-info">

            <span className="recommend-category">
              {item.category}
            </span>

            <h4>{item.name}</h4>

            <div className="recommend-price">
              ${item.price}
            </div>

          </div>

        </div>

      ))}

    </div>

  </div>

)}
</div>

      {selectedProduct && (

        <div className="product-modal">

          <div className="product-modal-content">

            <button
              className="close-modal"
              onClick={() =>
                setSelectedProduct(null)
              }
            >
              ✕
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <h2>
              {selectedProduct.name}
            </h2>

            <p>
              {selectedProduct.description}
            </p>

            <h3>
              ${selectedProduct.price}
            </h3>

            <button
              className="add-cart-btn"
              onClick={() => {

                if (cart.length >= 3) {
                  alert("Maximum 3 items only");
                  return;
                }

                setCart([
                  ...cart,
                  selectedProduct
                ]);

                alert(
                  `${selectedProduct.name} added to cart`
                );
              }}
            >
              Add To Cart
            </button>

          </div>

        </div>

      )}

      {cartOpen && (

        <div
          className="cart-backdrop"
          onClick={() => setCartOpen(false)}
        >

          <div
            className="cart-drawer"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="close-cart"
              onClick={() => setCartOpen(false)}
            >
              ✕
            </button>

            <h2>Shopping Cart</h2>

            {cart.length === 0 ? (

              <p>Your cart is empty.</p>

            ) : (

              <>

{cart.map((item) => (

  <div
    key={item.id}
    className="cart-item"
  >

    <img
      src={item.image}
      alt={item.name}
    />

    <div>

      <h4>{item.name}</h4>

      <p>${item.price}</p>

      <div className="quantity-controls">

        <button
          className="qty-btn"
          onClick={() =>
            updateQuantity(
              item.id,
              Math.max(1, item.quantity - 1)
            )
          }
        >
          −
        </button>

        <span className="qty-value">
          {item.quantity || 1}
        </span>

        <button
          className="qty-btn"
          onClick={() =>
            updateQuantity(
              item.id,
              Math.min(3, (item.quantity || 1) + 1)
            )
          }
        >
          +
        </button>

      </div>

      <small>
        Only 3 stocks available
      </small>

    </div>

  </div>

))}

<div className="checkout-agreement">
  <label>
    <input
      type="checkbox"
      checked={agreeTerms}
      onChange={(e) => setAgreeTerms(e.target.checked)}
    />
    I agree to the Terms & Conditions
  </label>
</div>

<button
  className="checkout-btn"
  disabled={!agreeTerms}
  onClick={() => {
    setCartOpen(false);
    setCheckoutOpen(true);
  }}
>
  Checkout
</button>

<div className="cart-total">
  Total: $
  {cart.reduce(
    (total, item) =>
      total + (item.price * (item.quantity || 1)),
    0
  )}
</div>



              </>

            )}

          </div>

        </div>

      )}

      {checkoutOpen && (

        <div
          className="checkout-backdrop"
          onClick={() => setCheckoutOpen(false)}
        >

          <div
            className="checkout-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="close-checkout"
              onClick={() => setCheckoutOpen(false)}
            >
              ✕
            </button>

            <h2>Secure Checkout</h2>

            <form className="checkout-form">

              <input
                type="text"
                placeholder="Full Name"
                required
              />

              <input
                type="email"
                placeholder="Email Address"
                required
              />

              <input
                type="tel"
                placeholder="Phone Number"
                required
              />

              <input
                type="text"
                placeholder="Street Address"
                required
              />

              <input
                type="text"
                placeholder="City"
                required
              />

              <input
                type="text"
                placeholder="Postal Code"
                required
              />

              <div className="checkout-total">

                Total: $

                {cart.reduce(
                  (total, item) =>
                    total + item.price,
                  0
                )}

              </div>

<div className="payment-section">
  <h3>Payment Method</h3>

  <div className="payment-options">

    <div
      className={`payment-card ${selectedMethod === "gcash" ? "active" : ""}`}
      onClick={() => setSelectedMethod("gcash")}
    >
      <img src="/gcash.png" alt="GCash" />
      <span>GCash</span>

      {selectedMethod === "gcash" && (
        <div className="check">✔</div>
      )}
    </div>

    <div
      className={`payment-card ${selectedMethod === "maya" ? "active" : ""}`}
      onClick={() => setSelectedMethod("maya")}
    >
      <img src="/maya.png" alt="Maya" />
      <span>Maya</span>

      {selectedMethod === "maya" && (
        <div className="check">✔</div>
      )}
    </div>

    <div
      className={`payment-card ${selectedMethod === "cod" ? "active" : ""}`}
      onClick={() => setSelectedMethod("cod")}
    >
      <div className="cod-text">Cash on Delivery</div>

      {selectedMethod === "cod" && (
        <div className="check">✔</div>
      )}
    </div>

  </div>

  {selectedMethod && (
    <div className="selected-summary">
      Selected: <b>{selectedMethod.toUpperCase()}</b>
    </div>
  )}
</div>

<button
  className="place-order-btn"
  disabled={!selectedMethod}
  onClick={() => {
    alert(`Order placed using ${selectedMethod}`);

    setCheckoutOpen(false);
    setCart([]);
    setSelectedMethod("");
  }}
>
  Place Order
</button>

            </form>

          </div>

        </div>

      )}

  </motion.section>

  );
}