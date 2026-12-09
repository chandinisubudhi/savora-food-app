import React from 'react';
import './Veg.css';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';
import 'react-toastify/dist/ReactToastify.css';
import { toast } from "react-toastify";

// Keep your existing vegItems array exactly as it is.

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
    name: 'Veg Biryani',
    price: 180,
    rating: 4.7,
    category: 'Rice Special',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600'
  },
  {
    id: 3,
    name: 'Masala Dosa',
    price: 100,
    rating: 4.6,
    category: 'South Indian',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600'
  },
  {
    id: 4,
    name: 'Veg Fried Rice',
    price: 150,
    rating: 4.5,
    category: 'Chinese',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600'
  },
  {
    id: 5,
    name: 'Chole Bhature',
    price: 160,
    rating: 4.8,
    category: 'North Indian',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=600'
  },
  {
    id: 6,
    name: 'Samosa',
    price: 140,
    rating: 4.4,
    category: 'Indian Snacks',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600'
  },
  {
    id: 7,
    name: 'Margherita Pizza',
    price: 250,
    rating: 4.7,
    category: 'Italian',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600'
  },
  {
    id: 8,
    name: 'Veg Momos',
    price: 120,
    rating: 4.5,
    category: 'Street Food',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600'
  },
  {
    id: 9,
    name: 'Palak Paneer',
    price: 190,
    rating: 4.6,
    category: 'North Indian',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600'
  },
  {
    id: 10,
    name: 'Veg Hakka Noodles',
    price: 160,
    rating: 4.5,
    category: 'Chinese',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600'
  }
];

function Veg() {

  let dispatch = useDispatch();

  return (
    

    
    <div className="veg-page">

      <div className="veg-header">
        <span className="veg-tag">FRESH • DELICIOUS • PURE VEG</span>
        <h1>Veg <span>Delights</span></h1>
        <p>Discover our delicious collection of vegetarian favourites.</p>
      </div>

      <div className="veg-grid">

        {vegItems.map((item) => (

          <div className="veg-card" key={item.id}>

            <div className="veg-image-container">
              <img src={item.image} alt={item.name} />
              <span className="veg-badge">PURE VEG</span>
            </div>

            <div className="veg-card-content">

              <div className="veg-category">
                {item.category}
              </div>

              <h2>{item.name}</h2>

              <div className="veg-rating">
                <span>★</span> {item.rating}
                <span className="veg-review"> • Customer Favourite</span>
              </div>

              <div className="veg-card-bottom">
                <h3>₹{item.price}</h3>

                <button
                  className="veg-cart-btn"
                  onClick={() => {
                    dispatch(addToCart(item));
                    toast.success(`The selected item ${item.name} is added to cart!`);
                  }}
  
		Add to Cart
                   
                >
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

export default Veg;

