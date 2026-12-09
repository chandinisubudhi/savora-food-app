
import React, { useState } from 'react';
import './SignIn.css';

function SignIn() {

  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setMessage('Please fill in all the fields.');
      return;
    }

    setMessage('Sign in form submitted successfully!');
  };

  return (

    <div className="signin-page">

      {/* LEFT SIDE */}

      <div className="signin-left">

        <div className="signin-brand">
          🥤 Chill & Sip
        </div>

        <div className="signin-welcome">

          <span className="signin-tag">
            🌿 FRESH FOOD. HAPPY MOOD.
          </span>

          <h1>
            Good Food,<br />
            <span>Great Moments.</span>
          </h1>

          <p>
            Discover delicious vegetarian meals,
            mouth-watering non-veg dishes and
            refreshing beverages all in one place.
          </p>

          <div className="signin-features">

            <div className="signin-feature">
              <span>🥗</span>
              <div>
                <h4>Fresh Ingredients</h4>
                <p>Quality food made with care.</p>
              </div>
            </div>

            <div className="signin-feature">
              <span>🍹</span>
              <div>
                <h4>Delicious Choices</h4>
                <p>Something special for everyone.</p>
              </div>
            </div>

            <div className="signin-feature">
              <span>🚀</span>
              <div>
                <h4>Easy Ordering</h4>
                <p>Your favourite food, just a click away.</p>
              </div>
            </div>

          </div>

        </div>

        <div className="signin-left-footer">
          © 2026 Chill & Sip. All rights reserved.
        </div>

      </div>

      {/* RIGHT SIDE LOGIN FORM */}

      <div className="signin-right">

        <div className="signin-card">

          <div className="signin-mobile-logo">
            🥤 Chill & Sip
          </div>

          <div className="signin-heading">

            <span className="signin-small-tag">
              WELCOME BACK
            </span>

            <h2>Sign In</h2>

            <p>
              Welcome back! Please enter your details.
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            {/* EMAIL */}

            <div className="signin-input-group">

              <label>Email Address</label>

              <div className="signin-input-wrapper">
                <span>✉</span>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            {/* PASSWORD */}

            <div className="signin-input-group">

              <label>Password</label>

              <div className="signin-input-wrapper">

                <span>🔒</span>

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>

              </div>

            </div>

            {/* REMEMBER ME */}

            <div className="signin-options">

              <label className="remember-label">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={e => setRemember(e.target.checked)}
                />
                Remember me
              </label>

              <a href="#forgot" onClick={(e) => {
                e.preventDefault();
                setMessage('Please contact support to reset your password.');
              }}>
                Forgot Password?
              </a>

            </div>

            {/* SUBMIT */}

            <button type="submit" className="signin-submit">
              Sign In →
            </button>

            {message && (
              <p className="signin-message" role="status">
                {message}
              </p>
            )}

          </form>

          <div className="signin-divider">
            <span>OR</span>
          </div>

          <p className="signin-register">
            Don't have an account?
            <a href="/signup"> Create Account</a>
          </p>

          <div className="signin-bottom">
            Freshness in every bite. Happiness in every sip. 💚
          </div>

        </div>

      </div>

    </div>

  );
}

export default SignIn;
