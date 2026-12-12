
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LocationPopup from "../components/LocationPopup";
import { useLocationContext } from "../context/LocationContext";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const { location } = useLocationContext();
const [showLocationPopup, setShowLocationPopup] = useState(false);

function handleLocationContinue() {
  setShowLocationPopup(false);
  navigate("/explore");
}

  const [role, setRole] = useState("customer");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
  e.preventDefault();
  setMessage("");

  if (!email.trim() || !password.trim()) {
    setMessage("Please enter your email and password.");
    return;
  }

  // Frontend demonstration only.
  // Real authentication will be added later.

  if (role === "customer") {
    if (location) {
      navigate("/explore");
    } else {
      setShowLocationPopup(true);
    }
  } else {
    setMessage("Seller dashboard is under development.");
  }
}
  return (
    <div className="login-page">
      <div className="login-container">

        {/* LEFT: BRANDING SECTION */}
        <section className="login-visual">
          <div className="visual-overlay">
            <Link to="/" className="login-brand">
              <img
                src="/images/Cooknest-icon.png"
                alt="CookNest icon"
              />
              <span>
                Cook<span className="brand-highlight">Nest</span>.
              </span>
            </Link>

            <div className="visual-message">
              <p className="visual-small-text">
                A taste of home, wherever you are
              </p>
              <h1>
                Good Food.
                <br />
                Good Mood.
              </h1>
              <div className="visual-divider"></div>
              <p className="visual-tagline">
                Homemade with love,
                <br />
                just for you.
              </p>
            </div>

            <p className="visual-footer">
              Bringing the warmth of homemade food closer to everyone.
            </p>
          </div>
        </section>

        {/* RIGHT: LOGIN FORM */}
        <section className="login-form-section">
          <div className="login-form-wrapper">

            <Link to="/" className="mobile-login-brand">
              <img
                src="/images/Cooknest-icon.png"
                alt="CookNest"
              />
              <span>Cook<span>Nest</span>.</span>
            </Link>

            <div className="login-heading">
              <p className="login-eyebrow">WELCOME TO COOKNEST</p>
              <h2>Welcome Back!</h2>
              <p>Log in to continue your CookNest journey.</p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>

                <div className="password-input">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className="login-options">
                <label className="remember-option">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>

                <Link to="/forgot-password" className="forgot-link">
                  Forgot Password?
                </Link>
              </div>

              <button type="submit" className="login-button">
                Login
              </button>

              {message && (
                <p className="login-message" role="status">
                  {message}
                </p>
              )}
            </form>

            <div className="login-divider">
              <span></span>
              <p>or continue as</p>
              <span></span>
            </div>

            <div className="role-selection">
              <button
                type="button"
                className={
                  role === "customer"
                    ? "role-button active"
                    : "role-button"
                }
                onClick={() => setRole("customer")}
              >
                <span className="role-icon">♧</span>
                Customer
              </button>

              <button
                type="button"
                className={
                  role === "seller"
                    ? "role-button active"
                    : "role-button"
                }
                onClick={() => setRole("seller")}
              >
                <span className="role-icon">⌂</span>
                Seller
              </button>
            </div>

            <p className="signup-text">
              Don't have an account?{" "}
              <Link to="/register">Sign Up</Link>
            </p>

            <p className="login-bottom-note">
              Made with care, for the love of homemade food.
            </p>

          </div>
        </section>
{showLocationPopup && (
  <LocationPopup onContinue={handleLocationContinue} />
)}
      </div>
    </div>
  );
}

export default Login;
