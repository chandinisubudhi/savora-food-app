import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {removeFromCart,increaseQuantity,decreaseQuantity,clearCart} from "./CartSlice";
import { toast } from "react-toastify";
import "./Cart.css";
import { QRCode } from "react-qr-code";

function Cart() {

  // GET CART ITEMS
  const cartItems = useSelector((state) => state.cart || []);
  const dispatch = useDispatch();

  // CALCULATE TOTAL ITEMS
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity, 0
  );

  // CALCULATE TOTAL PRICE
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  return (
    <div className="cart-page">

      {/* HEADING */}
      <div className="cart-heading">
        <h1>My Shopping Cart</h1>
        <p>Fresh choices, delicious moments!</p>
      </div>

      {cartItems.length === 0 ? (

        /* EMPTY CART */
        <div className="empty-cart">
          <h2>Your Cart is Empty</h2>
          <p>Looks like you haven't added anything to your cart yet.</p>

          <a href="/home" className="explore-btn">
            Explore Our Menu
          </a>
        </div>

      ) : (

        <>

          {/* CART ITEMS */}
          <div className="cart-items">

            {cartItems.map((item) => (

              <div className="cart-item" key={item.id}>

                {/* ITEM DETAILS */}
                <div className="item-details">
                  <h3>{item.name}</h3>

                  <p className="item-price">
                    Price: ₹{item.price}
                  </p>
                </div>

                {/* QUANTITY CONTROLS */}
                <div className="quantity-controls">

                  <button
                    onClick={() => {
                      if (item.quantity > 1) {
                        dispatch(decreaseQuantity(item.id));
                      } else {
                        dispatch(removeFromCart(item.id));
                        toast.error(`${item.name} removed from cart!`);
                      }
                    }}
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      dispatch(increaseQuantity(item.id))
                    }
                  >
                    +
                  </button>

                </div>

                {/* ITEM TOTAL */}
                <p className="item-total">
                  ₹{item.price * item.quantity}
                </p>

                {/* REMOVE BUTTON */}
                <button
                  className="remove-btn"
                  onClick={() => {
                    dispatch(removeFromCart(item.id));
                    toast.error(`${item.name} removed from cart!`);
                  }}
                >
                  Remove
                </button>

              </div>

            ))}

          </div>

          {/* ORDER SUMMARY */}
          <div className="cart-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="summary-total">
              <span>Total Amount</span>
              <span>₹{totalPrice}</span>
            </div>

            {/* PAYMENT QR CODE */}
            <div className="payment-section">

              <h4>Scan UPI QR to Pay ₹{totalPrice.toFixed(2)}</h4>

              <QRCode
              
                value={`upi://pay?pa=9490879964@upi&pn=SAVORA%20RESTAURANT&am=${totalPrice.toFixed(2)}&cu=INR`}
                size={180}
                
              />

              <p>Scan this QR code to make your payment.</p>

            </div>

          </div>

          {/* ACTION BUTTONS */}
          <div className="cart-actions">

            <button
              className="clear-cart-btn"
              onClick={() => {
                dispatch(clearCart());
                toast.success("Cart cleared successfully!");
              }}
            >
              Clear Cart
            </button>

            <button
              className="checkout-btn"
              onClick={() =>
                alert("Thank you for choosing Savora!")
              }
            >
              Proceed to Checkout
            </button>

          </div>

        </>

      )}

    </div>
  );
}

export default Cart;
