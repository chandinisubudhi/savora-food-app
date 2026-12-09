
import React from "react";
import "./Home.css";

function Home() {

  return (
    <div className="home-page">

      {/* Hero Section */}

      <section className="hero-section">

        <div className="hero-content">

          <p className="hero-tag">WELCOME TO SAVORA</p>

          <h1>
            Delicious Food,
            <span> Delivered Fresh.</span>
          </h1>

          <p className="hero-description">
            Discover your favourite meals and enjoy delicious
            food delivered right to your doorstep.
          </p>

          <div className="hero-buttons">
            <a href="/veg" className="explore-btn">
              Explore Menu
            </a>

            <a href="/about" className="about-btn">
              Know More
            </a>
          </div>

        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=800"
            alt="Delicious food"
          />
        </div>

      </section>


      {/* Categories Section */}

      <section className="categories-section">

        <div className="section-heading">
          <p>EXPLORE OUR MENU</p>
          <h2>What are you craving today?</h2>
        </div>

        <div className="category-container">

          <a href="/veg" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400"
              alt="Vegetarian food"
            />
            <h3>Veg</h3>
            <p>Fresh and healthy meals</p>
          </a>

          <a href="/nonveg" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400"
              alt="Non vegetarian food"
            />
            <h3>Non-Veg</h3>
            <p>Delicious and spicy dishes</p>
          </a>

          <a href="/refreshments" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400"
              alt="Refreshments"
            />
            <h3>Refreshments</h3>
            <p>Drinks and refreshing treats</p>
          </a>

        </div>

      </section>


      {/* Special Section */}

      <section className="special-section">

        <div>
          <p className="special-tag">MADE WITH LOVE</p>

          <h2>Good Food Makes Every Moment Special!</h2>

          <p>
            From delicious meals to refreshing drinks,
            Savora brings happiness to your dining experience.
          </p>

          <a href="/veg" className="special-btn">
            Order Your Favourite Food
          </a>
        </div>

        <div className="special-emoji">
          🍕
        </div>

      </section>


      {/* Footer */}

      <footer className="home-footer">
        <h2>SAVORA.</h2>
        <p>Good Food. Great Mood. Always Fresh.</p>
        <p>© 2026 Savora. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;

