

import React from "react";
import { Link } from "react-router-dom";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="savora-about">

      {/* HERO SECTION */}
      <section className="savora-hero">

        <div className="hero-background">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1800"
            alt="Beautiful gourmet dining spread"
          />
        </div>

        <div className="hero-shade"></div>

        <div className="hero-inner">

          <span className="hero-kicker">
            <span></span> WELCOME TO SAVORA
          </span>

          <h1>
            A Taste of
            <br />
            <em>Something</em> Beautiful.
          </h1>

          <p>
            Where exceptional flavours meet meaningful moments.
            Discover food that brings people together and makes
            every occasion worth remembering.
          </p>

          <Link to="/veg" className="savora-primary-btn">
            EXPLORE OUR MENU <span>↗</span>
          </Link>

        </div>

        <div className="hero-footer">
          <span>GOOD FOOD. BEAUTIFUL MOMENTS.</span>
          <span>EST. WITH LOVE</span>
        </div>

        <div className="hero-side-text">SAVORA — THE ART OF TASTE</div>

      </section>


      {/* INTRODUCTION */}
      <section className="savora-story">

        <div className="story-topline">
          <span>01 / OUR STORY</span>
          <span>MORE THAN JUST A MEAL</span>
        </div>

        <div className="story-layout">

          <div className="story-left">
            <span className="gold-label">THE SAVORA EXPERIENCE</span>

            <h2>
              Food is our
              <br />
              <em>love language.</em>
            </h2>

            <div className="story-image">
              <img
                src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000"
                alt="Fresh and delicious food"
              />
              <span className="image-caption">
                MADE FOR MOMENTS THAT MATTER
              </span>
            </div>
          </div>

          <div className="story-right">

            <div className="story-decoration">S</div>

            <p className="story-lead">
              We believe that the best memories are made
              around good food.
            </p>

            <p>
              A comforting favourite after a long day.
              A new flavour that surprises you. A meal
              shared with the people who matter most.
              These are the moments that inspire SAVORA.
            </p>

            <p>
              We bring together a world of delicious choices
              in one place — from satisfying vegetarian meals
              to flavourful non-vegetarian favourites and
              refreshing beverages.
            </p>

            <p>
              Our purpose is simple: make discovering and
              choosing your favourite food a delightful,
              convenient and memorable experience.
            </p>

            <Link to="/veg" className="savora-text-link">
              DISCOVER OUR MENU <span>→</span>
            </Link>

          </div>

        </div>

      </section>


      {/* FULL WIDTH IMAGE BANNER */}
      <section className="savora-image-banner">

        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800"
          alt="Elegant food presentation"
        />

        <div className="image-banner-overlay">
          <span>OUR PHILOSOPHY</span>
          <h2>
            Great food.
            <br />
            <em>Greater feelings.</em>
          </h2>
          <p>
            Because every flavour deserves to be experienced.
          </p>
        </div>

      </section>


      {/* BRAND VALUES */}
      <section className="savora-values">

        <div className="values-heading">
          <div>
            <span className="gold-label">02 / WHAT DEFINES US</span>
            <h2>
              The values behind
              <br />
              <em>every experience.</em>
            </h2>
          </div>

          <p>
            More than a food platform, SAVORA is built
            around the little things that make every
            food experience special.
          </p>
        </div>

        <div className="values-list">

          <div className="value-item">
            <span className="value-index">01</span>
            <div className="value-symbol">✧</div>
            <div className="value-description">
              <h3>Quality in Every Choice</h3>
              <p>
                We believe good food begins with quality.
                We value freshness, flavour and thoughtful
                food choices.
              </p>
            </div>
            
          </div>

          <div className="value-item">
            <span className="value-index">02</span>
            <div className="value-symbol">♡</div>
            <div className="value-description">
              <h3>A Passion for Flavour</h3>
              <p>
                From familiar favourites to exciting
                discoveries, we celebrate the joy
                of exploring different flavours.
              </p>
            </div>
            
          </div>

          <div className="value-item">
            <span className="value-index">03</span>
            <div className="value-symbol">◇</div>
            <div className="value-description">
              <h3>Experience That Matters</h3>
              <p>
                We focus on making every interaction
                simple, convenient and enjoyable.
              </p>
            </div>
       
          </div>

        </div>

      </section>


      {/* MISSION AND VISION */}
      <section className="savora-purpose">

        <div className="purpose-header">
          <span className="gold-label">03 / OUR PURPOSE</span>
          <h2>
            Driven by passion.
            <br />
            <em>Guided by purpose.</em>
          </h2>
        </div>

        <div className="purpose-grid">

          <div className="purpose-card mission-card">
            <span className="purpose-number">01 — OUR MISSION</span>

            <div className="purpose-line"></div>

            <h3>
              Making every
              <br />
              food choice
              <br />
              <em>effortless.</em>
            </h3>

            <p>
              To create a convenient and enjoyable
              food discovery experience that brings
              delicious choices closer to everyone.
            </p>

            <span className="purpose-decoration">S</span>
          </div>

          <div className="purpose-card vision-card">
            <span className="purpose-number">02 — OUR VISION</span>

            <div className="purpose-line"></div>

            <h3>
              Becoming a
              <br />
              favourite place
              <br />
              <em>for every craving.</em>
            </h3>

            <p>
              To build a trusted food destination
              known for variety, simplicity, great
              experiences and customer happiness.
            </p>

            <span className="purpose-decoration">S</span>
          </div>

        </div>

      </section>


      {/* FINAL CTA */}
      <section className="savora-ending">

        <div className="ending-image">
          <img
            src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1800"
            alt="Beautiful food ingredients"
          />
        </div>

        <div className="ending-overlay"></div>

        <div className="ending-content">

          <span>YOUR NEXT FAVOURITE IS WAITING</span>

          <h2>
            Make room for
            <br />
            <em>something delicious.</em>
          </h2>

          <p>
            Explore the flavours you love.
            Discover something new.
            Make every meal a moment.
          </p>

          <Link to="/veg" className="savora-primary-btn">
            FIND YOUR FAVOURITE <span>↗</span>
          </Link>

        </div>

        <div className="ending-brand">
          SAVORA
        </div>

      </section>

    </div>
  );
}

export default AboutUs;
