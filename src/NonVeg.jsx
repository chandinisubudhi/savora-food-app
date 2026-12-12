
import React from 'react';
import './NonVeg.css';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';

const nonVegItems = [
  {
    id: 11,
    name: 'Andhra Chicken Curry',
    price: 240,
    rating: 4.8,
    category: 'Andhra Special',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600'
  },
  {
    id: 12,
    name: 'Prawns Masala',
    price: 290,
    rating: 4.7,
    category: 'Seafood Special',
    image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600'
  },
  {
    id: 13,
    name: 'Chicken Kebab',
    price: 220,
    rating: 4.9,
    category: 'Tandoori Special',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600'
  },
  {
    id: 14,
    name: 'Mutton Rogan Josh',
    price: 340,
    rating: 4.8,
    category: 'Kashmiri Special',
    image: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=600'
  },
  {
    id: 15,
    name: 'Chicken Manchurian',
    price: 210,
    rating: 4.6,
    category: 'Chinese Special',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=600'
  },
  {
    id: 16,
    name: 'Coastal Fish Curry',
    price: 230,
    rating: 4.7,
    category: 'Coastal Special',
    image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=600'
  },
  {
    id: 17,
    name: 'Chicken Keema',
    price: 200,
    rating: 4.5,
    category: 'Indian Special',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600'
  },
  {
    id: 18,
    name: 'Egg Masala',
    price: 150,
    rating: 4.5,
    category: 'Homestyle Curry',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600'
  },
  {
    id: 19,
    name: 'Chicken Seekh Kebab',
    price: 250,
    rating: 4.8,
    category: 'Grill Special',
    image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=600'
  },
  {
    id: 20,
    name: 'Hyderabadi Haleem',
    price: 280,
    rating: 4.9,
    category: 'Hyderabadi Special',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600'
  },
  {
    id: 21,
    name: 'Butter Chicken',
    price: 280,
    rating: 4.9,
    category: 'Punjabi Special',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600'
  },
  {
    id: 22,
    name: 'Chicken Dum Biryani',
    price: 260,
    rating: 4.9,
    category: 'Biryani Special',
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600'
  },
  {
    id: 23,
    name: 'Grilled Fish Fillet',
    price: 320,
    rating: 4.7,
    category: 'Seafood Special',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600'
  },
  {
    id: 24,
    name: 'Chicken Lollipop',
    price: 230,
    rating: 4.8,
    category: 'Indo-Chinese',
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600'
  },
  {
    id: 25,
    name: 'Mutton Biryani',
    price: 330,
    rating: 4.9,
    category: 'Biryani Special',
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600'
  },
  {
    id: 26,
    name: 'Chicken Tikka',
    price: 240,
    rating: 4.8,
    category: 'Tandoori Special',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600'
  },
  {
    id: 27,
    name: 'Fish Fingers',
    price: 210,
    rating: 4.6,
    category: 'Seafood Snacks',
    image: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=600'
  },
  {
    id: 28,
    name: 'Chicken Alfredo Pasta',
    price: 260,
    rating: 4.7,
    category: 'Italian Special',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600'
  },
  {
    id: 29,
    name: 'Grilled Chicken Steak',
    price: 350,
    rating: 4.9,
    category: 'Continental',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600'
  },
  {
    id: 30,
    name: 'Chicken Shawarma',
    price: 180,
    rating: 4.8,
    category: 'Middle Eastern',
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600'
  }
];

function NonVeg() {
  const dispatch = useDispatch();

  return (
    <div className="nonveg-page">

      <div className="nonveg-header">
        <span className="nonveg-tag">
          THE ART OF PREMIUM NON-VEGETARIAN DINING
        </span>

        <h1>
          Non-Veg <span>Collection.</span>
        </h1>

        <p>
          Rich flavours, signature recipes and unforgettable dining experiences.
        </p>

        <div className="nonveg-header-line"></div>
      </div>

      <div className="nonveg-section-heading">
        <div>
          <span className="nonveg-section-tag">OUR SELECTION</span>
          <h2>Explore the Menu</h2>
        </div>

        <span className="nonveg-count">20 SIGNATURE DISHES</span>
      </div>

      <div className="nonveg-grid">

        {nonVegItems.map((item) => (

          <div className="nonveg-card" key={item.id}>

            <div className="nonveg-image-container">

              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
              />

              <span className="nonveg-badge">
                NON VEG
              </span>

              <span className="nonveg-image-number">
                {String(item.id - 10).padStart(2, '0')}
              </span>

            </div>

            <div className="nonveg-card-content">

              <div className="nonveg-category">
                {item.category}
              </div>

              <h2>{item.name}</h2>

              <div className="nonveg-rating">
                <span>★</span>
                {item.rating}

                <span className="nonveg-review">
                  · Customer Favourite
                </span>
              </div>

              <div className="nonveg-card-bottom">

                <div className="nonveg-price">
                  <span>PRICE</span>
                  <h3>₹{item.price}</h3>
                </div>

                <button
                  className="nonveg-cart-btn"
                  onClick={() => dispatch(addToCart(item))}
                >
                  <span>+</span> Add to Cart
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

      <div className="nonveg-footer-note">
        <span>✦</span> BOLD FLAVOURS. TIMELESS TASTE. ALWAYS.
      </div>

    </div>
  );
}

export default NonVeg;
