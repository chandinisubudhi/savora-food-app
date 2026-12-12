
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./SignIn.css";

function SignIn() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Sign in form submitted!");
  };

  return (
    <div className="signin-page">

      <div className="signin-image">
        <div className="signin-image-content">
          <span>WELCOME BACK</span>
          <h1>Good Food Awaits You.</h1>
          <p>
            Sign in to explore your favourite dishes and enjoy
            delicious moments with SAVORA.
          </p>
        </div>
      </div>

      <div className="signin-form-section">

        <form className="signin-form" onSubmit={handleSubmit}>

          <Link to="/" className="signin-logo">
            SAVORA<span>.</span>
          </Link>

          <span className="signin-tag">WELCOME BACK</span>

          <h2>Sign In</h2>

          <p className="signin-description">
            Enter your details to continue.
          </p>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>

          <div className="signin-password">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button type="submit" className="signin-submit">
            Sign In
          </button>

          <p className="signin-bottom">
            Don't have an account?
            <Link to="/signup"> Sign Up</Link>
          </p>

          <Link to="/" className="signin-back">
            ← Back to Home
          </Link>

        </form>

      </div>
    </div>
  );
}

export default SignIn;
