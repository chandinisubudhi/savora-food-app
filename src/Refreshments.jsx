

import React from 'react';
import './Refreshments.css';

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
  }
];

function Refreshments() {
  return (
    <div className="refresh-page">

      <div className="refresh-header">
        <span className="refresh-tag">
          COOL • FRESH • REFRESHING
        </span>

        <h1>Refreshing <span>Drinks</span></h1>

        <p>Chill out with our refreshing drinks and delicious shakes.</p>
      </div>

      <div className="refresh-grid">
        {refreshmentItems.map((item) => (
          <div className="refresh-card" key={item.id}>

            <div className="refresh-image-container">
              <img src={item.image} alt={item.name} />

              <span className="refresh-badge">
                FRESH
              </span>
            </div>

            <div className="refresh-card-content">

              <div className="refresh-category">
                {item.category}
              </div>

              <h2>{item.name}</h2>

              <div className="refresh-rating">
                <span>★</span> {item.rating}
                <span className="refresh-review">
                  {' '}• Customer Favourite
                </span>
              </div>

              <div className="refresh-card-bottom">
                <h3>₹{item.price}</h3>

                <button className="refresh-cart-btn">
                  + Add to Cart
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Refreshments;
