
import React from 'react';
import './Veg.css';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';
import 'react-toastify/dist/ReactToastify.css';
import { toast } from "react-toastify";

const vegItems = [
  {
    id: 1,
    name: 'Paneer Butter Masala',
    price: 220,
    rating: 4.8,
    category: 'North Indian',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600'
  },
  {
    id: 2,
    name: 'Hyderabadi Veg Biryani',
    price: 190,
    rating: 4.9,
    category: 'Rice Special',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600'
  },
  {
    id: 3,
    name: 'Masala Dosa',
    price: 110,
    rating: 4.7,
    category: 'South Indian',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600'
  },
  {
    id: 4,
    name: 'Veg Fried Rice',
    price: 160,
    rating: 4.6,
    category: 'Chinese',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600'
  },
  {
    id: 5,
    name: 'Chole Bhature',
    price: 170,
    rating: 4.8,
    category: 'North Indian',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=600'
  },
  {
    id: 6,
    name: 'Crispy Samosa',
    price: 80,
    rating: 4.5,
    category: 'Indian Snacks',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600'
  },
  {
    id: 7,
    name: 'Margherita Pizza',
    price: 250,
    rating: 4.8,
    category: 'Italian',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600'
  },
  {
    id: 8,
    name: 'Veg Momos',
    price: 130,
    rating: 4.6,
    category: 'Street Food',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600'
  },
  {
    id: 9,
    name: 'Palak Paneer',
    price: 200,
    rating: 4.7,
    category: 'North Indian',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600'
  },
  {
    id: 10,
    name: 'Veg Hakka Noodles',
    price: 170,
    rating: 4.6,
    category: 'Chinese',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600'
  },
  {
    id: 11,
    name: 'Creamy White Sauce Pasta',
    price: 210,
    rating: 4.8,
    category: 'Italian',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600'
  },
  {
    id: 12,
    name: 'Classic Veg Burger',
    price: 150,
    rating: 4.5,
    category: 'Fast Food',
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600'
  },
  {
    id: 13,
    name: 'Crispy Spring Rolls',
    price: 140,
    rating: 4.6,
    category: 'Chinese',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600'
  },
  {
    id: 14,
    name: 'Creamy Mushroom Soup',
    price: 130,
    rating: 4.7,
    category: 'Soups',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600'
  },
  {
    id: 15,
    name: 'Mexican Veg Tacos',
    price: 180,
    rating: 4.8,
    category: 'Mexican',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600'
  },
  {
    id: 16,
    name: 'Paneer Tikka',
    price: 190,
    rating: 4.9,
    category: 'Tandoor Special',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600'
  },
  {
    id: 17,
    name: 'Garden Fresh Salad',
    price: 145,
    rating: 4.5,
    category: 'Healthy Choice',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600'
  },
  {
    id: 18,
    name: 'Cheese Garlic Bread',
    price: 120,
    rating: 4.7,
    category: 'Bakery',
    image: 'https://images.unsplash.com/photo-1573140401552-3fab0b24306f?w=600'
  },
  {
    id: 19,
    name: 'Aloo Paratha',
    price: 100,
    rating: 4.6,
    category: 'Indian Breakfast',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600'
  },
  {
    id: 20,
    name: 'Vegetable Lasagna',
    price: 240,
    rating: 4.8,
    category: 'Italian',
    image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600'
  }
];

function Veg() {
  let dispatch = useDispatch();

  return (
    <div className="veg-page">

      <div className="veg-header">
        <span className="veg-tag">THE ART OF PURE VEGETARIAN DINING</span>
        <h1>Veg <span>Collection.</span></h1>
        <p>Thoughtfully prepared favourites, made for unforgettable moments.</p>
        <div className="veg-header-line"></div>
      </div>

      <div className="veg-section-heading">
        <div>
          <span className="veg-section-tag">OUR SELECTION</span>
          <h2>Explore the Menu</h2>
        </div>
        <span className="veg-count">20 SIGNATURE DISHES</span>
      </div>

      <div className="veg-grid">
        {vegItems.map((item) => (
          <div className="veg-card" key={item.id}>

            <div className="veg-image-container">
              <img src={item.image} alt={item.name} loading="lazy" />
              <span className="veg-badge">PURE VEG</span>
              <span className="veg-image-number">
                {String(item.id).padStart(2, '0')}
              </span>
            </div>

            <div className="veg-card-content">

              <div className="veg-category">
                {item.category}
              </div>

              <h2>{item.name}</h2>

              <div className="veg-rating">
                <span>★</span>
                {item.rating}
                <span className="veg-review"> · Customer Favourite</span>
              </div>

              <div className="veg-card-bottom">
                <div className="veg-price">
                  <span>PRICE</span>
                  <h3>₹{item.price}</h3>
                </div>

                <button
                  className="veg-cart-btn"
                  onClick={() => {
                    dispatch(addToCart(item));
                    toast.success(`${item.name} added to cart!`);
                  }}
                >
                  <span>+</span> Add to Cart
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>

      <div className="veg-footer-note">
        <span>✦</span> GOOD FOOD. GOOD MOOD. ALWAYS.
      </div>

    </div>
  );
}

export default Veg;
