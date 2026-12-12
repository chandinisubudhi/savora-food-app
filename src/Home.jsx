
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="home-hero">
        <div className="home-hero-content">
          <span className="home-tag">WELCOME TO SAVORA</span>

          <h1>
            Discover the Art of <span>Good Food</span>
          </h1>

          <p>
            Delicious food, wonderful flavours, and unforgettable
            moments. Your favourite meals are just a click away.
          </p>

          <div className="home-buttons">
            <Link to="/veg" className="home-btn">
              Explore Menu
            </Link>

            <Link to="/about" className="home-outline-btn">
              Discover SAVORA
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="home-intro">
        <div className="home-intro-content">
          <span className="home-tag">A TASTE OF HAPPINESS</span>

          <h2>Food That Brings People Together</h2>

          <p>
            At SAVORA, every meal is an opportunity to enjoy
            something special. Explore a delicious collection of
            vegetarian dishes, non-vegetarian favourites, and
            refreshing beverages.
          </p>

          <Link to="/about" className="home-text-link">
            Know More About Us →
          </Link>
        </div>

        <div className="home-intro-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
            alt="Delicious food"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="home-categories">

        <div className="home-section-heading">
          <span className="home-tag">EXPLORE OUR COLLECTION</span>
          <h2>Something Delicious for Everyone</h2>
          <p>
            Find your favourites from our carefully selected menu.
          </p>
        </div>

        <div className="category-grid">

          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700"
              alt="Vegetarian food"
            />

            <div className="category-content">
              <span>01</span>
              <h3>Vegetarian Delights</h3>
              <p>Fresh flavours and delicious vegetarian meals.</p>
              <Link to="/veg">Explore Veg →</Link>
            </div>
          </div>

          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700"
              alt="Non vegetarian food"
            />

            <div className="category-content">
              <span>02</span>
              <h3>Non-Veg Specials</h3>
              <p>Enjoy rich flavours and satisfying favourites.</p>
              <Link to="/nonveg">Explore Non-Veg →</Link>
            </div>
          </div>

          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700"
              alt="Refreshing beverages"
            />

            <div className="category-content">
              <span>03</span>
              <h3>Refreshing Drinks</h3>
              <p>Cool beverages to make every moment better.</p>
              <Link to="/refreshments">Explore Drinks →</Link>
            </div>
          </div>

        </div>
      </section>

      {/* Why Choose Savora */}
      <section className="home-features">

        <div className="home-section-heading">
          <span className="home-tag">THE SAVORA EXPERIENCE</span>
          <h2>Why You'll Love Us</h2>
        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div>🥗</div>
            <h3>Fresh Choices</h3>
            <p>Discover a variety of delicious food options.</p>
          </div>

          <div className="feature-card">
            <div>🍽️</div>
            <h3>Wide Selection</h3>
            <p>Something special for every food lover.</p>
          </div>

          <div className="feature-card">
            <div>⚡</div>
            <h3>Easy Ordering</h3>
            <p>Browse your favourites and add them to your cart.</p>
          </div>

          <div className="feature-card">
            <div>💚</div>
            <h3>Made for You</h3>
            <p>A simple and enjoyable food ordering experience.</p>
          </div>

        </div>
      </section>

      {/* Closing Banner */}
      <section className="home-banner">
        <span className="home-tag">YOUR NEXT FAVOURITE MEAL AWAITS</span>
        <h2>Good Food. Great Taste. Happy Moments.</h2>
        <p>Make every meal memorable with SAVORA.</p>

        <Link to="/veg" className="home-btn">
          Order Now
        </Link>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <h2>SAVORA<span>.</span></h2>
        <p>Bringing happiness to your table, one meal at a time.</p>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/veg">Menu</Link>
          <Link to="/cart">My Cart</Link>
        </div>

        <p className="footer-copy">
          © 2026 SAVORA. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default Home;
