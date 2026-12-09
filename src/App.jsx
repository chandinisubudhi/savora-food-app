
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

  return (
    
    <BrowserRouter>

      <header className="savora-header">

        {/* Logo */}
        <Link to="/home" className="savora-logo">
          <span className="logo-icon">🍽️</span>
          <span className="logo-text">savora</span>
          <span className="logo-dot">.</span>
        </Link>

        {/* Menu Links */}
        <nav className="savora-nav">

          <Link to="/home">Home</Link>

          <Link to="/veg">Veg</Link>

          <Link to="/nonveg">Non-Veg</Link>

          <Link to="/refreshments">Refreshments</Link>

          <Link to="/about">About Us</Link>

        </nav>

        {/* Right Section */}
        <div className="header-actions">

          <Link to="/signup" className="signup-link">
            Sign Up
          </Link>

          <Link to="/signin" className="signin-btn">
            Sign In
          </Link>

          <Link to="/cart" className="cart-link">
            <span className="cart-icon">🛒</span>
            <span>Cart</span>
            <span className="cart-count">
              {cartItems.length}
            </span>
          </Link>

        </div>

      </header>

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
        <ToastContainer position="bottom-center" autoClose={2000} />
      </main>
     
    </BrowserRouter>
  );
}

export default App;



