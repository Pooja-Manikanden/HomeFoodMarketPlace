
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">

        {/* Brand Section */}
        <div className="footer-about">

          <a href="#home" className="footer-brand">
            <img
              src="/images/Cooknest-icon.png"
              alt="CookNest"
              className="footer-logo-icon"
            />

            <span className="footer-brand-name">
              Cook<span>Nest</span>.
            </span>
          </a>

          <p className="footer-description">
            Bringing the warmth of homemade food
            closer to everyone.
          </p>

        </div>

        {/* Footer Links */}
        <div className="footer-links">

          <div>
            <h4>Explore</h4>
            <a href="#categories">Food categories</a>
            <a href="#subscriptions">Meal subscriptions</a>
            <a href="#how-it-works">How it works</a>
          </div>

          <div>
            <h4>For Sellers</h4>
            <a href="#seller">Become a seller</a>
            <a href="#seller">How selling works</a>
          </div>

          <div>
            <h4>Support</h4>
            <a href="#contact">Contact us</a>
            <a href="#faq">FAQs</a>
          </div>

        </div>
      </div>

      {/* Copyright Section */}
      <div className="footer-bottom">
        <p>© 2026 CookNest. All rights reserved.</p>
        <p>Made with care, for the love of homemade food.</p>
      </div>

    </footer>
  );
}

export default Footer;
