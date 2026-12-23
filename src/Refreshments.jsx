import React from 'react'; // imports react
import './Refreshments.css'; // imports page styling
import { useDispatch } from 'react-redux'; // used to dispatch redux actions
import { addToCart } from './CartSlice'; // imports the add to cart action

// stores all refreshments with their details
const refreshmentItems = [
  { id: 1, name: 'Cold Coffee', price: 120, rating: 4.8, category: 'Coffee', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600' }, // stores the drink details
  { id: 2, name: 'Chocolate Milkshake', price: 150, rating: 4.9, category: 'Milkshake', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600' },
  { id: 3, name: 'Fresh Lime Soda', price: 70, rating: 4.5, category: 'Coolers', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8JLQOzvTKDfAR1fZC2auGb0vykicZKD-74M2NRSP0ow&s=10' },
  { id: 4, name: 'Strawberry Shake', price: 140, rating: 4.7, category: 'Milkshake', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKG3IH2VlE_MHlep25YlC5YkPvtGIK99-LlqIEas9t1Q&s=10' },
  { id: 5, name: 'Orange Juice', price: 90, rating: 4.6, category: 'Fresh Juice', image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600' },
  { id: 6, name: 'Mango Smoothie', price: 130, rating: 4.8, category: 'Smoothie', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGUkLsGKZwxbtTG29P4xmCvvx5SdwvWWK9031nMsDUYA&s=10' },
  { id: 7, name: 'Iced Tea', price: 80, rating: 4.5, category: 'Coolers', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600' },
  { id: 8, name: 'Vanilla Milkshake', price: 130, rating: 4.7, category: 'Milkshake', image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=600' },
  { id: 9, name: 'Watermelon Juice', price: 85, rating: 4.6, category: 'Fresh Juice', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnnf6dK1-E1oWHCxpBW1Qm8FlHkX8AfTHTU9im55PKyw&s=10' },
  { id: 10, name: 'Mint Mojito', price: 110, rating: 4.8, category: 'Mocktails', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNH7BbrKDrP-icac1_w_TMQ7WcSJZAUnlo9UGp35URUQ&s=10' },
  { id: 11, name: 'Classic Cappuccino', price: 140, rating: 4.8, category: 'Coffee', image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=600' },
  { id: 12, name: 'Blue Lagoon', price: 130, rating: 4.7, category: 'Mocktails', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShAMn3YHt8faSqwMvHudZhqlItalWbIXXPjupFC2SFag&s=10' },
  { id: 13, name: 'Pineapple Juice', price: 100, rating: 4.6, category: 'Fresh Juice', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOpXfQEus4ibNpE1T7NKdU3pWfwQqZguygLt-2b16sug&s=10' },
  { id: 14, name: 'Oreo Milkshake', price: 160, rating: 4.9, category: 'Milkshake', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600' },
  { id: 15, name: 'Peach Iced Tea', price: 100, rating: 4.6, category: 'Coolers', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600' },
  { id: 16, name: 'Green Apple Mojito', price: 140, rating: 4.8, category: 'Mocktails', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR80wMv6xviuhrMaJDWNygEf2U5HBNyu6MTZemvt4Mj3w&s=10' },
  { id: 17, name: 'Banana Smoothie', price: 120, rating: 4.7, category: 'Smoothie', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX5O-OtoR0d9uzcy_YGTaJcAe-FplKRf2NTuxIWqU1Ow&s=10' },
  { id: 18, name: 'Espresso', price: 90, rating: 4.8, category: 'Coffee', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600' },
  { id: 19, name: 'Pomegranate Juice', price: 120, rating: 4.7, category: 'Fresh Juice', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-iWOn3mv4Wk65wVzFPv-QdQam2UH3Ipl3K6dRmrGONg&s=10' },
  { id: 20, name: 'Caramel Frappuccino', price: 180, rating: 4.9, category: 'Special Coffee', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600' }
];

function Refreshments() {
  const dispatch = useDispatch(); // gets the dispatch function for cart actions

  return (
    <div className="refresh-page"> {/* main container of the refreshments page */}
      <div className="refresh-header"> {/* displays the page heading */}
        <span className="refresh-count">20 SIGNATURE DRINKS</span> {/* shows the total number of drinks */}
      </div>

      <div className="refresh-grid"> {/* arranges the drinks in a grid */}
        {refreshmentItems.map((item) => ( // loops through all drinks and displays each one
          <div className="refresh-card" key={item.id}> {/* creates a separate card for each drink */}
            <div className="refresh-image-container"> {/* contains the drink image and labels */}
              <img src={item.image} alt={item.name} loading="lazy" /> {/* displays the drink image */}
              <span className="refresh-badge">FRESH</span> {/* displays the freshness label */}
              <span className="refresh-image-number">{String(item.id).padStart(2, '0')}</span> {/* displays the item number */}
            </div>

            <div className="refresh-card-content"> {/* contains the drink details */}
              <div className="refresh-category">{item.category}</div> {/* displays the drink category */}
              <h2>{item.name}</h2> {/* displays the drink name */}

              <div className="refresh-rating"> {/* displays the customer rating */}
                <span>★</span> {item.rating}
                <span className="refresh-review">· Customer Favourite</span> {/* displays the review label */}
              </div>

              <div className="refresh-card-bottom"> {/* contains the price and cart button */}
                <div className="refresh-price"> {/* displays the drink price */}
                  <span>PRICE</span>
                  <h3>₹{item.price}</h3>
                </div>

                <button className="refresh-cart-btn" onClick={() => dispatch(addToCart(item))}> {/* adds the selected drink to cart */}
                  <span>+</span> Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="refresh-footer-note"> {/* displays the closing message */}
        <span>✦</span> SIP FRESH. FEEL GOOD. REPEAT.
      </div>
    </div>
  );
}

export default Refreshments; // exports the component for use in other files