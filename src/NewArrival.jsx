export default function NewArrival() {
  return (
    <section className="new-arrivals-page">

      <div className="new-arrivals-hero">
        <span>JUST DROPPED</span>

        <h1>
          New
          <br />
          Arrivals
        </h1>

        <p>
          Discover the latest styles crafted for comfort,
          performance, and everyday confidence.
        </p>
      </div>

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

    </section>
  );
}