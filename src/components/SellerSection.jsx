
function SellerSection() {
  return (
    <section className="seller-section" id="seller">
      <div className="seller-image">
        <img
          src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=900"
          alt="Home cook preparing food in a kitchen"
        />
      </div>

      <div className="seller-content">
        <span className="eyebrow">A PLACE FOR HOME COOKS</span>

        <h2>
          Your kitchen has
          <span> something special.</span>
        </h2>

        <p>
          Turn your passion for cooking into an opportunity.
          Share your homemade food with people looking for
          the comfort of a home-cooked meal.
        </p>

        <a href="#seller-signup" className="primary-button">
          Become a Home Seller <span>→</span>
        </a>
      </div>
    </section>
  );
}

export default SellerSection;
