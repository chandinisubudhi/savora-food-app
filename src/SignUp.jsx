
import React, { useState } from 'react';
import './SignUp.css';

function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const [agree, setAgree] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage('Passwords do not match!');
      return;
    }

    if (!agree) {
      setMessage('Please accept the terms and conditions.');
      return;
    }

    setMessage('Account created successfully!');
  };

  return (
    <div className="signup-page">

      {/* LEFT SECTION */}
      <div className="signup-left">
        <div className="signup-brand">
          <span className="brand-icon">🥗</span>
          <h2>Chill & Sip</h2>
        </div>

        <div className="signup-left-content">
          <span className="signup-tag">JOIN OUR FOOD COMMUNITY</span>

          <h1>
            Good Food.
            <br />
            Good Mood.
            <br />
            <span>Great Moments.</span>
          </h1>

          <p>
            Create your account and discover delicious meals,
            refreshing drinks and amazing food experiences.
          </p>

          <div className="signup-features">
            <div>✓ Fresh and delicious food</div>
            <div>✓ Easy and quick ordering</div>
            <div>✓ Exclusive member offers</div>
          </div>
        </div>

        <div className="signup-left-footer">
          © 2026 Chill & Sip. All rights reserved.
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="signup-right">

        <div className="signup-card">

          <div className="signup-heading">
            <span className="signup-small-title">START YOUR JOURNEY</span>
            <h2>Create Account</h2>
            <p>Sign up to enjoy your favourite food!</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="signup-input-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="signup-input-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="signup-input-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                title="Enter a valid 10-digit phone number"
                required
              />
            </div>

            <div className="signup-input-group">
              <label>Password</label>
              <div className="signup-password-box">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  minLength="6"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="signup-input-group">
              <label>Confirm Password</label>
              <div className="signup-password-box">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  minLength="6"
                  required
                />
                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <label className="signup-terms">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />
              <span>
                I agree to the Terms & Conditions and Privacy Policy.
              </span>
            </label>

            <button type="submit" className="signup-submit">
              Create Account <span>→</span>
            </button>

            {message && (
              <p className="signup-message">{message}</p>
            )}

          </form>

          <div className="signup-divider">
            <span>OR</span>
          </div>

          <p className="signup-login-link">
            Already have an account?
            <a href="/signin"> Sign In</a>
          </p>

        </div>
      </div>
    </div>
  );
}

export default SignUp;
