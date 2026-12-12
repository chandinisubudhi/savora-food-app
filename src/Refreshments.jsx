
import React from 'react';
import './Refreshments.css';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';

const refreshmentItems = [
  {
    id: 1,
    name: 'Cold Coffee',
    price: 120,
    rating: 4.8,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600'
  },
  {
    id: 2,
    name: 'Chocolate Milkshake',
    price: 150,
    rating: 4.9,
    category: 'Milkshake',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600'
  },
  {
    id: 3,
    name: 'Fresh Lime Soda',
    price: 70,
    rating: 4.5,
    category: 'Coolers',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=600'
  },
  {
    id: 4,
    name: 'Strawberry Shake',
    price: 140,
    rating: 4.7,
    category: 'Milkshake',
    image: 'https://images.unsplash.com/photo-1553787499-6f913324f4ce?w=600'
  },
  {
    id: 5,
    name: 'Orange Juice',
    price: 90,
    rating: 4.6,
    category: 'Fresh Juice',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600'
  },
  {
    id: 6,
    name: 'Mango Smoothie',
    price: 130,
    rating: 4.8,
    category: 'Smoothie',
    image: 'https://images.unsplash.com/photo-1502741224143-90386d7f8c82?w=600'
  },
  {
    id: 7,
    name: 'Iced Tea',
    price: 80,
    rating: 4.5,
    category: 'Coolers',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600'
  },
  {
    id: 8,
    name: 'Vanilla Milkshake',
    price: 130,
    rating: 4.7,
    category: 'Milkshake',
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=600'
  },
  {
    id: 9,
    name: 'Watermelon Juice',
    price: 85,
    rating: 4.6,
    category: 'Fresh Juice',
    image: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=600'
  },
  {
    id: 10,
    name: 'Mint Mojito',
    price: 110,
    rating: 4.8,
    category: 'Mocktails',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=600'
  },
  {
    id: 11,
    name: 'Classic Cappuccino',
    price: 140,
    rating: 4.8,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=600'
  },
  {
    id: 12,
    name: 'Blue Lagoon',
    price: 130,
    rating: 4.7,
    category: 'Mocktails',
    image: 'https://images.unsplash.com/photo-1536935338788846bb9981813?w=600'
  },
  {
    id: 13,
    name: 'Pineapple Juice',
    price: 100,
    rating: 4.6,
    category: 'Fresh Juice',
    image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=600'
  },
  {
    id: 14,
    name: 'Oreo Milkshake',
    price: 160,
    rating: 4.9,
    category: 'Milkshake',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600'
  },
  {
    id: 15,
    name: 'Peach Iced Tea',
    price: 100,
    rating: 4.6,
    category: 'Coolers',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600'
  },
  {
    id: 16,
    name: 'Green Apple Mojito',
    price: 140,
    rating: 4.8,
    category: 'Mocktails',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=600'
  },
  {
    id: 17,
    name: 'Banana Smoothie',
    price: 120,
    rating: 4.7,
    category: 'Smoothie',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=600'
  },
  {
    id: 18,
    name: 'Espresso',
    price: 90,
    rating: 4.8,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600'
  },
  {
    id: 19,
    name: 'Pomegranate Juice',
    price: 120,
    rating: 4.7,
    category: 'Fresh Juice',
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=600'
  },
  {
    id: 20,
    name: 'Caramel Frappuccino',
    price: 180,
    rating: 4.9,
    category: 'Special Coffee',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600'
  }
];

function Refreshments() {
  const dispatch = useDispatch();

  return (
    <div className="refresh-page">

      <div className="refresh-header">

        <span className="refresh-tag">
          THE ART OF FRESHNESS & FLAVOUR
        </span>

        <h1>
          Refreshing <span>Collection.</span>
        </h1>

        <p>
          Sip something special. Discover handcrafted drinks made to refresh your day.
        </p>

        <div className="refresh-header-line"></div>

      </div>

      <div className="refresh-section-heading">

        <div>
          <span className="refresh-section-tag">
            OUR SELECTION
          </span>

          <h2>Explore the Menu</h2>
        </div>

        <span className="refresh-count">
          20 SIGNATURE DRINKS
        </span>

      </div>

      <div className="refresh-grid">

        {refreshmentItems.map((item) => (

          <div className="refresh-card" key={item.id}>

            <div className="refresh-image-container">

              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
              />

              <span className="refresh-badge">
                FRESH
              </span>

              <span className="refresh-image-number">
                {String(item.id).padStart(2, '0')}
              </span>

            </div>

            <div className="refresh-card-content">

              <div className="refresh-category">
                {item.category}
              </div>

              <h2>{item.name}</h2>

              <div className="refresh-rating">
                <span>★</span>
                {item.rating}

                <span className="refresh-review">
                  · Customer Favourite
                </span>
              </div>

              <div className="refresh-card-bottom">

                <div className="refresh-price">
                  <span>PRICE</span>
                  <h3>₹{item.price}</h3>
                </div>

                <button
                  className="refresh-cart-btn"
                  onClick={() => dispatch(addToCart(item))}
                >
                  <span>+</span> Add to Cart
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

      <div className="refresh-footer-note">
        <span>✦</span> SIP FRESH. FEEL GOOD. REPEAT.
      </div>

    </div>
  );
}

export default Refreshments;

