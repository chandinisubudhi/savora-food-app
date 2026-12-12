
import React from "react";
import { Link } from "react-router-dom";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-tag">WELCOME TO SAVORA</span>

          <h1>Good Food. Great Moments.</h1>

          <p>
            Bringing delicious flavours, fresh ingredients, and
            happiness to your table, one meal at a time.
          </p>

          <Link to="/veg" className="about-btn">
            Explore Our Menu
          </Link>
        </div>
      </section>

      {/* About Introduction */}
      <section className="about-intro">

        <div className="about-intro-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
            alt="Freshly prepared delicious food"
          />
        </div>

        <div className="about-intro-content">
          <span className="about-tag">OUR STORY</span>

          <h2>More Than Just Food, It's an Experience</h2>

          <p>
            At SAVORA, we believe that food brings people together.
            Every meal should be a delightful experience filled with
            taste, freshness, and love.
          </p>

          <p>
            Our platform makes it easy to discover and enjoy a variety
            of delicious vegetarian dishes, non-vegetarian favourites,
            and refreshing beverages.
          </p>

          <p>
            We are committed to making food ordering simple,
            convenient, and enjoyable for everyone.
          </p>
        </div>

      </section>

      {/* Mission and Vision */}
      <section className="mission-vision">

        <div className="mv-card">
          <div className="mv-icon">🎯</div>

          <h3>Our Mission</h3>

          <p>
            To provide a simple and convenient food ordering
            experience while connecting people with delicious
            food and quality service.
          </p>
        </div>

        <div className="mv-card">
          <div className="mv-icon">🌟</div>

          <h3>Our Vision</h3>

          <p>
            To become a trusted food ordering destination known
            for great taste, customer satisfaction, and a
            memorable dining experience.
          </p>
        </div>

      </section>

      {/* Why Choose Us */}
      <section className="why-savora">

        <div className="why-heading">
          <span className="about-tag">WHY SAVORA?</span>

          <h2>What Makes Us Special</h2>

          <p>
            We focus on making every food ordering experience
            convenient, enjoyable, and satisfying.
          </p>
        </div>

        <div className="why-grid">

          <div className="why-card">
            <div className="why-icon">🥗</div>
            <h3>Fresh Ingredients</h3>
            <p>
              We value freshness and delicious flavours in
              every food choice.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">🍽️</div>
            <h3>Wide Food Variety</h3>
            <p>
              Explore vegetarian meals, non-vegetarian dishes,
              and refreshing drinks.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">⚡</div>
            <h3>Easy Ordering</h3>
            <p>
              Enjoy a smooth and simple way to browse food
              and place your orders.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">💚</div>
            <h3>Customer First</h3>
            <p>
              Your satisfaction and enjoyable experience
              are always our priorities.
            </p>
          </div>

        </div>
      </section>

      {/* Closing Banner */}
      <section className="about-banner">

        <h2>Great Food Makes Every Moment Better!</h2>

        <p>
          Discover your favourites and make every meal special
          with SAVORA.
        </p>

        <Link to="/veg" className="about-btn banner-btn">
          Order Your Favourite Food
        </Link>

      </section>

    </div>
  );
}

export default AboutUs;

