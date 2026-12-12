
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./SignUp.css";

function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Registration form submitted successfully!");
  };

  return (
    <div className="signup-page">

      {/* Left Image Section */}
      <div className="signup-image">
        <div className="signup-image-content">
          <span>JOIN THE SAVORA FAMILY</span>

          <h1>Every Great Meal Starts Here.</h1>

          <p>
            Create your account and discover delicious meals,
            refreshing drinks, and wonderful food experiences.
          </p>
        </div>
      </div>

      {/* Registration Form */}
      <div className="signup-form-section">

        <form className="signup-form" onSubmit={handleSubmit}>

          <Link to="/" className="signup-logo">
            SAVORA<span>.</span>
          </Link>

          <span className="signup-tag">GET STARTED</span>

          <h2>Create Account</h2>

          <p className="signup-description">
            Join us and make every meal special.
          </p>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            pattern="[0-9]{10}"
            title="Enter a valid 10-digit phone number"
            required
          />

          <label>Password</label>

          <div className="signup-password">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create a password"
              minLength="6"
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <label>Confirm Password</label>

          <div className="signup-password">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm your password"
              minLength="6"
              required
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
            >
              {showConfirmPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button type="submit" className="signup-submit">
            Create Account
          </button>

          <p className="signup-bottom">
            Already have an account?
            <Link to="/signin"> Sign In</Link>
          </p>

          <Link to="/" className="signup-back">
            ← Back to Home
          </Link>

        </form>

      </div>
    </div>
  );
}

export default SignUp;
