export default function Collections() {
  return (
    <section className="collections-page">

      <div className="collections-hero">
        <span>NEW SEASON</span>

        <h1>
          Curated
          <br />
          Collections
        </h1>

        <p>
          Explore premium styles crafted for modern lifestyles.
        </p>
      </div>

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

    </section>
  );
}