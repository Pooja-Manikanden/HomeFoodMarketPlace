import { useNavigate } from "react-router-dom";

function Navbar() {
    const navigate=useNavigate();
  return (
    <nav className="navbar">
      
 
<a href="#home" className="logo">
  <img
    src="/images/Cooknest-icon.png"
    alt="CookNest icon"
    className="navbar-icon"
  />

  <span className="logo-text">
    Cook<span>Nest</span>
  </span>
</a>



      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#categories">Explore Food</a>
        <a href="#how-it-works">How It Works</a>
        <a href="#seller">Become a Seller</a>
      </div>

      <div className="nav-actions">
        <button
  className="login-btn"
  onClick={() => navigate("/login")}
>
  Login
</button>
        <a href="#signup" className="signup-button">Get Started</a>
      </div>
    </nav>
  );
}

export default Navbar;
