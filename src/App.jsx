
import { BrowserRouter, Link, Route, Routes } from "react-router-dom"; // imports components to handle page navigation
import AboutUs from "./AboutUs"; // imports the about us page
import Home from "./Home"; // imports the home page
import NonVeg from "./NonVeg"; // imports the non-veg page
import Veg from "./Veg"; // imports the veg page
import Refreshments from "./Refreshments"; // imports the refreshments page
import Register from "./Register"; // imports the registration page
import Login from "./Login"; // imports the login page
import Cart from "./Cart"; // imports the cart page
import { useSelector } from "react-redux"; // used to access cart data from redux
import "./App.css"; // imports the main app styling
import { ToastContainer } from "react-toastify"; // imports the toast notification container
import "react-toastify/dist/ReactToastify.css"; // imports the toast notification styling

function App() { // creates the main app component

  const cartItems = useSelector(
    (globalState) => globalState.cart // gets all cart items from the redux store
  );

  let user = JSON.parse(localStorage.getItem("loggedInUser")); // gets the logged-in user's details from local storage

  let logoutLogics = () => { // handles the logout process
    localStorage.removeItem("loggedInUser"); // removes the user's login details
    window.location.reload(); // refreshes the page after logout
  };

  const cartCount = cartItems.reduce(
    (total, item) => total + (item.quantity || 1), // adds the quantities of all cart items
    0 // starts the total count from zero
  );

  return (
    <BrowserRouter> {/* enables navigation between different pages */}
      <div className="app-wrapper"> {/* main wrapper for the entire website */}

        {/* PREMIUM NAVBAR */}
        <header className="savora-header"> {/* creates the website navigation bar */}

          {/* LOGO */}
          <Link to="/home" className="savora-logo"> {/* makes the logo clickable and opens the home page */}

            <span className="logo-monogram">S</span> {/* displays the savora logo letter */}

            <span className="logo-content"> {/* groups the logo name and tagline */}
              <span className="logo-text">SAVORA</span> {/* displays the website name */}
              <span className="logo-tagline"> {/* displays the tagline below the logo */}
                THE ART OF FINE DINING
              </span>
            </span>

          </Link>

          {/* NAVIGATION */}
          <nav className="savora-nav"> {/* contains links to the main pages */}
            <Link to="/home">Home</Link> {/* opens the home page */}
            <Link to="/veg">Veg</Link> {/* opens the veg page */}
            <Link to="/nonveg">Non-Veg</Link> {/* opens the non-veg page */}
            <Link to="/refreshments">Refreshments</Link> {/* opens the refreshments page */}
            <Link to="/about">About Us</Link> {/* opens the about us page */}
          </nav>

          {/* HEADER ACTIONS */}
          <div className="header-actions"> {/* contains login, register, logout and cart options */}

            {user ? ( // checks whether a user is logged in
              <>
                <span>Welcome {user.name}</span> {/* displays the logged-in user's name */}

                <button onClick={logoutLogics}> {/* calls the logout function when clicked */}
                  Logout
                </button>
              </>
            ) : ( // runs when no user is logged in
              <>
                <Link to="/register" className="register"> {/* opens the registration page */}
                  Register
                </Link>

                <Link to="/login" className="login"> {/* opens the login page */}
                  Login
                </Link>
              </>
            )}

            <Link to="/cart" className="cart-link"> {/* opens the shopping cart page */}
              <span>♧</span> {/* displays the cart symbol */}
              <span>Cart</span> {/* displays the cart label */}
              <span className="cart-count"> {/* displays the total number of cart items */}
                {cartCount}
              </span>
            </Link>

          </div>

        </header>

        {/* ROUTES */}
        <main> {/* displays the page selected by the user */}
          <Routes> {/* defines all the available website routes */}
            <Route path="/" element={<Home />} /> {/* displays the home page by default */}
            <Route path="/home" element={<Home />} /> {/* opens the home page */}
            <Route path="/veg" element={<Veg />} /> {/* opens the veg page */}
            <Route path="/nonveg" element={<NonVeg />} /> {/* opens the non-veg page */}
            <Route path="/refreshments" element={<Refreshments />} /> {/* opens the refreshments page */}
            <Route path="/register" element={<Register />} /> {/* opens the registration page */}
            <Route path="/login" element={<Login />} /> {/* opens the login page */}
            <Route path="/about" element={<AboutUs />} /> {/* opens the about us page */}
            <Route path="/cart" element={<Cart />} /> {/* opens the cart page */}
          </Routes>
        </main>

        {/* TOAST NOTIFICATIONS */}
        <ToastContainer
          position="top-right" // displays notifications at the top-right corner
          autoClose={2000} // closes notifications automatically after 2 seconds
        />

      </div>
    </BrowserRouter>
  );
}

export default App; // exports the app component
