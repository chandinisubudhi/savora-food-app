
import React from 'react'; // imports react
import './NonVeg.css'; // imports page styling
import { useDispatch } from 'react-redux'; // used to dispatch redux actions
import { addToCart } from './CartSlice'; // imports the add to cart action

// stores all non-veg food items with their details
const nonVegItems = [
  { id: 1, name: 'Andhra Chicken Curry', price: 240, rating: 4.8, category: 'Andhra Special', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMLC8ms72YETQ82Fq_JCDpUdpvP-La_G4Py4Iu6Xbyow&s' }, // stores the food details
  { id: 2, name: 'Prawns Masala', price: 290, rating: 4.7, category: 'Seafood Special', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoBWhw8xpuuXp-njf3ekZQR_TCY6VCYQetyGNMlSbskA&s=10' },
  { id: 3, name: 'Chicken Kebab', price: 220, rating: 4.9, category: 'Tandoori Special', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600' },
  { id: 4, name: 'Mutton Rogan Josh', price: 340, rating: 4.8, category: 'Kashmiri Special', image: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=600' },
  { id: 5, name: 'Chicken Manchurian', price: 210, rating: 4.6, category: 'Chinese Special', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIIve_awSEWLzqB-17AB3hK6bOBzqhrWrA3n53HNv1Ug&s=10' },
  { id: 6, name: 'Coastal Fish Curry', price: 230, rating: 4.7, category: 'Coastal Special', image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=600' },
  { id: 7, name: 'Chicken Keema', price: 200, rating: 4.5, category: 'Indian Special', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrrPaviz5KICx0_lxqISOjAEQC3RwR5BYfHw4zg46pTQ&s=10' },
  { id: 8, name: 'Egg Masala', price: 150, rating: 4.5, category: 'Homestyle Curry', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkt8WHD75fEZ0DIO8G_afVWbwEVpYyW0FvU4EaDaOXcg&s=10' },
  { id: 9, name: 'Chicken Seekh Kebab', price: 250, rating: 4.8, category: 'Grill Special', image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=600' },
  { id: 10, name: 'Hyderabadi Haleem', price: 280, rating: 4.9, category: 'Hyderabadi Special', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqcGuW9OXiY_cpRkBdKgZ9V5zvL1uIuc2FP4Kqrf-VAg&s=10' },
  { id: 11, name: 'Butter Chicken', price: 280, rating: 4.9, category: 'Punjabi Special', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600' },
  { id: 12, name: 'Chicken Dum Biryani', price: 260, rating: 4.9, category: 'Biryani Special', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPIe--qsFRhvwZOXSfCEM5Tly36Z5Q_DzYdU8DkGY_KA&s=10' },
  { id: 13, name: 'Grilled Fish Fillet', price: 320, rating: 4.7, category: 'Seafood Special', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600' },
  { id: 14, name: 'Chicken Lollipop', price: 230, rating: 4.8, category: 'Indo-Chinese', image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600' },
  { id: 15, name: 'Mutton Biryani', price: 330, rating: 4.9, category: 'Biryani Special', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLQGq4lz3qOK31gHfrm03Iq0-HdgUeVGp29L-lgjovhw&s=10' },
  { id: 16, name: 'Chicken Tikka', price: 240, rating: 4.8, category: 'Tandoori Special', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbrrZsqaKxtTzb_brRYmtJHWfLchCaeBsaIIEnegiduw&s=10' },
  { id: 17, name: 'Fish Fingers', price: 210, rating: 4.6, category: 'Seafood Snacks', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKhFdtoPBKhicS1aZGVwlX1tmJGZSXViEelWiSEsHOww&s=10' },
  { id: 18, name: 'Chicken Alfredo Pasta', price: 260, rating: 4.7, category: 'Italian Special', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600' },
  { id: 19, name: 'Grilled Chicken Steak', price: 350, rating: 4.9, category: 'Continental', image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600' },
  { id: 20, name: 'Chicken Shawarma', price: 180, rating: 4.8, category: 'Middle Eastern', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzWOB7FLg_ybfzK2SA7waVLMMUV2cwa7DArOd7x5_MUw&s=10' }
];

function NonVeg() {
  const dispatch = useDispatch(); // gets the dispatch function for cart actions

  return (
    <div className="nonveg-page"> {/* main container of the non-veg page */}
      <div className="nonveg-header"> {/* displays the page heading */}
        <span className="nonveg-count">20 SIGNATURE DISHES</span> {/* shows the total number of dishes */}
      </div>

      <div className="nonveg-grid"> {/* arranges the dishes in a grid */}
        {nonVegItems.map((item) => ( // loops through all dishes and displays each one
          <div className="nonveg-card" key={item.id}> {/* creates a separate card for each dish */}
            <div className="nonveg-image-container"> {/* contains the food image and labels */}
              <img src={item.image} alt={item.name} loading="lazy" /> {/* displays the food image */}
              <span className="nonveg-badge">NON VEG</span> {/* displays the food category label */}
              <span className="nonveg-image-number">{String(item.id).padStart(2, '0')}</span> {/* displays the item number */}
            </div>

            <div className="nonveg-card-content"> {/* contains the food details */}
              <div className="nonveg-category">{item.category}</div> {/* displays the food category */}
              <h2>{item.name}</h2> {/* displays the food name */}

              <div className="nonveg-rating"> {/* displays the customer rating */}
                <span>★</span> {item.rating}
                <span className="nonveg-review">· Customer Favourite</span> {/* displays the review label */}
              </div>

              <div className="nonveg-card-bottom"> {/* contains the price and cart button */}
                <div className="nonveg-price"> {/* displays the food price */}
                  <span>PRICE</span>
                  <h3>₹{item.price}</h3>
                </div>

                <button className="nonveg-cart-btn" onClick={() => dispatch(addToCart(item))}> {/* adds the selected dish to cart */}
                  <span>+</span> Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="nonveg-footer-note"> {/* displays the closing message */}
        <span>✦</span> BOLD FLAVOURS. TIMELESS TASTE. ALWAYS.
      </div>
    </div>
  );
}

export default NonVeg; // exports the component for use in other files

