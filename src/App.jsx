
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

import AboutUs from "./AboutUs";
import Home from "./Home";
import NonVeg from "./NonVeg";
import Veg from "./Veg";
import Refreshments from "./Refreshments";
import SignUp from "./SignUp";
import SignIn from "./SignIn";
import Cart from "./Cart";

import { useSelector } from "react-redux";
import "./App.css";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const cartItems = useSelector(
    (globalState) => globalState.cart
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  return (
    <BrowserRouter>
      <div className="app-wrapper">

        {/* PREMIUM NAVBAR */}
        <header className="savora-header">

          {/* PREMIUM LOGO */}
          <Link to="/home" className="savora-logo">

            <span className="logo-monogram">S</span>

            <span className="logo-content">
              <span className="logo-text">SAVORA</span>
              <span className="logo-tagline">
                THE ART OF FINE DINING
              </span>
            </span>

          </Link>

          {/* NAVIGATION */}
          <nav className="savora-nav">
            <Link to="/home">Home</Link>
            <Link to="/veg">Veg</Link>
            <Link to="/nonveg">Non-Veg</Link>
            <Link to="/refreshments">Refreshments</Link>
            <Link to="/about">About Us</Link>
          </nav>

          {/* HEADER ACTIONS */}
          <div className="header-actions">

            <Link to="/signup" className="signup-link">
              Sign Up
            </Link>

            <Link to="/signin" className="signin-btn">
              Sign In
            </Link>

            <Link to="/cart" className="cart-link">
              <span>♧</span>
              <span>Cart</span>
              <span className="cart-count">
                {cartCount}
              </span>
            </Link>

          </div>

        </header>

        {/* ROUTES */}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/veg" element={<Veg />} />
            <Route path="/nonveg" element={<NonVeg />} />
            <Route path="/refreshments" element={<Refreshments />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </main>

        <ToastContainer
          position="bottom-center"
          autoClose={2000}
        />

      </div>
    </BrowserRouter>
  );
}

export default App;



