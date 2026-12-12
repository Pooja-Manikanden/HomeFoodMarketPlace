
import { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import "./Register.css";

function Register() {
  const [role, setRole] = useState("customer");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    kitchenName: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    // Backend registration will be connected later.
    console.log("Selected role:", role);
    console.log("Registration details:", formData);

    setMessage("Registration form is ready! Backend connection is the next step.");
  };

  return (
    <div className="register-page">
      <div className="register-header">
        <Link to="/" className="register-logo">
          CookNest<span>.</span>
        </Link>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>

      <main className="register-main">
        <div className="register-container">
          <div className="register-heading">
            <span className="register-tag">JOIN OUR COMMUNITY</span>
            <h1>Create your CookNest account</h1>
            <p>
              Discover homemade goodness or share your cooking with others.
            </p>
          </div>

          <div className="role-selection">
            <button
              type="button"
              className={`role-card ${role === "customer" ? "active" : ""}`}
              onClick={() => {
                setRole("customer");
                setMessage("");
              }}
            >
              <span className="role-icon">🍽️</span>
              <span className="role-title">I'm a Customer</span>
              <span className="role-description">
                I want to discover and order homemade food.
              </span>
            </button>

            <button
              type="button"
              className={`role-card ${role === "seller" ? "active" : ""}`}
              onClick={() => {
                setRole("seller");
                setMessage("");
              }}
            >
              <span className="role-icon">👩‍🍳</span>
              <span className="role-title">I'm a Home Cook</span>
              <span className="role-description">
                I want to share and sell my homemade food.
              </span>
            </button>
          </div>

          <form className="register-form" onSubmit={handleSubmit}>
            <h2>
              {role === "customer"
                ? "Customer Details"
                : "Home Cook Details"}
            </h2>

            <div className="register-field">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-field">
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

            <div className="register-field">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            {role === "seller" && (
              <div className="register-field">
                <label>Kitchen / Business Name</label>
                <input
                  type="text"
                  name="kitchenName"
                  placeholder="Example: Amma's Kitchen"
                  value={formData.kitchenName}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <div className="register-field">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                minLength="6"
                required
              />
            </div>

            <div className="register-field">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                minLength="6"
                required
              />
            </div>

            {message && (
              <p className="register-message">{message}</p>
            )}

            <button type="submit" className="register-submit">
              Create {role === "customer" ? "Customer" : "Home Cook"} Account
            </button>

            <p className="register-login">
              Already registered? <Link to="/login">Login here</Link>
            </p>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Register;
