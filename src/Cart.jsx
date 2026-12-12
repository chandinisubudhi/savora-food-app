
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, increaseQuantity, decreaseQuantity } from "./CartSlice";
import "./Cart.css";

function Cart() {
  const cartItems = useSelector((globalState) => globalState.cart);
  const dispatch = useDispatch();

  const totalItems = cartItems.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0
  );

  return (
    <div className="cart-page">

      <div className="cart-heading">
        <span className="cart-subtitle">YOUR SELECTION</span>
        <h1>My Shopping Cart</h1>
        <p>Thoughtfully selected, deliciously prepared.</p>
      </div>

      {cartItems.length === 0 ? (

        <div className="empty-cart">
          <div className="empty-cart-icon">♧</div>
          <h2>Your Cart is Empty</h2>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <a href="/home" className="continue-shopping">
            Explore Our Menu
          </a>
        </div>

      ) : (

        <div className="cart-layout">

          {/* CART ITEMS */}
          <div className="cart-items-section">

            <div className="cart-items-header">
              <h2>Your Items</h2>
              <span>{totalItems} Items</span>
            </div>

            {cartItems.map((item) => (

              <div className="cart-item" key={item.id}>

                <div className="cart-item-details">

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>₹{item.price} per item</p>
                  </div>

                  <div className="cart-item-actions">

                    <div className="quantity-control">

                      <button
                        onClick={() => {
                          if ((item.quantity || 1) > 1) {
                            dispatch(decreaseQuantity(item.id));
                          } else {
                            dispatch(removeFromCart(item.id));
                          }
                        }}
                      >
                        −
                      </button>

                      <span>{item.quantity || 1}</span>

                      <button
                        onClick={() =>
                          dispatch(increaseQuantity(item.id))
                        }
                      >
                        +
                      </button>

                    </div>

                    <span className="item-total">
                      ₹{item.price * (item.quantity || 1)}
                    </span>

                  </div>

                </div>

                <button
                  className="remove-btn"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  Remove from Cart
                </button>

              </div>

            ))}

            <a href="/home" className="back-to-menu">
              ← Continue Exploring Menu
            </a>

          </div>

          {/* ORDER SUMMARY */}
          <div className="cart-summary">

            <span className="summary-subtitle">YOUR ORDER</span>

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{totalPrice}</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Total Amount</span>
              <span>₹{totalPrice}</span>
            </div>

            <button
              className="checkout-btn"
              onClick={() =>
                alert("Thank you for choosing Savora!")
              }
            >
              Proceed to Checkout →
            </button>

            <p className="summary-note">
              Thank you for dining with Savora.
            </p>

          </div>

        </div>

      )}

    </div>
  );
}

export default Cart;
