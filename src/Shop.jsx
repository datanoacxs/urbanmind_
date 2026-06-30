export default function Shop() {
  return (
    <section className="shop-page">

      <div className="shop-hero">
        <div className="shop-hero-content">
          <span className="shop-tag">NEW SEASON</span>

          <h1>
            Move Beyond
            <br />
            Limits.
          </h1>

          <p>
            Premium apparel engineered for performance,
            comfort, and everyday lifestyle.
          </p>

          <button className="shop-btn">
            Explore Collection
          </button>
        </div>
      </div>

      <div className="section-header">
        <h2>Featured Products</h2>
        <p>Designed for modern movement.</p>
      </div>

<div className="products-grid">

  <div className="product-card">
    <div className="product-badge">BEST SELLER</div>

    <div className="product-image">
      <img src="/hoodie.jpg" alt="Urban Hoodie" />

      <div className="product-overlay">
        <button>Quick View</button>
      </div>
    </div>

    <div className="product-info">
      <span className="product-category">
        MEN'S LIFESTYLE
      </span>

      <h3>Urban Hoodie</h3>

      <p>
        Soft heavyweight fleece designed for all-day comfort.
      </p>

      <div className="product-colors">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="product-bottom">
        <div>
          <div className="rating">★★★★★</div>
          <span className="reviews">(124 Reviews)</span>
        </div>

        <div className="price">$59</div>
      </div>
    </div>
  </div>

  <div className="product-card">
    <div className="product-badge">NEW RELEASE</div>

    <div className="product-image">
      <img src="/jacket.jpg" alt="Premium Jacket" />

      <div className="product-overlay">
        <button>Quick View</button>
      </div>
    </div>

    <div className="product-info">
      <span className="product-category">
        WINTER COLLECTION
      </span>

      <h3>Premium Jacket</h3>

      <p>
        Built for warmth, movement and premium style.
      </p>

      <div className="product-colors">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="product-bottom">
        <div>
          <div className="rating">★★★★★</div>
          <span className="reviews">(98 Reviews)</span>
        </div>

        <div className="price">$89</div>
      </div>
    </div>
  </div>

  <div className="product-card">
    <div className="product-badge">TRENDING</div>

    <div className="product-image">
      <img src="/shirt.jpg" alt="Classic Tee" />

      <div className="product-overlay">
        <button>Quick View</button>
      </div>
    </div>

    <div className="product-info">
      <span className="product-category">
        EVERYDAY ESSENTIAL
      </span>

      <h3>Classic Tee</h3>

      <p>
        Lightweight comfort with a timeless silhouette.
      </p>

      <div className="product-colors">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="product-bottom">
        <div>
          <div className="rating">★★★★★</div>
          <span className="reviews">(212 Reviews)</span>
        </div>

        <div className="price">$29</div>
      </div>
    </div>
  </div>

  <div className="product-card">
    <div className="product-badge">LIMITED</div>

    <div className="product-image">
      <img src="/shoes.jpg" alt="Street Sneakers" />

      <div className="product-overlay">
        <button>Quick View</button>
      </div>
    </div>

    <div className="product-info">
      <span className="product-category">
        PERFORMANCE SERIES
      </span>

      <h3>Street Sneakers</h3>

      <p>
        Responsive cushioning for everyday movement.
      </p>

      <div className="product-colors">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="product-bottom">
        <div>
          <div className="rating">★★★★★</div>
          <span className="reviews">(305 Reviews)</span>
        </div>

        <div className="price">$99</div>
      </div>
    </div>
  </div>

</div>
        

      

    </section>
  );
}