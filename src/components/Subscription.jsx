
function Subscription() {
  return (
    <section className="subscription-section" id="subscriptions">
      <div className="subscription-content">
        <span className="eyebrow">YOUR MEALS, YOUR ROUTINE</span>

        <h2>
          Make homemade food
          <span> part of every day.</span>
        </h2>

        <p>
          Busy weekdays? Missing home food? Choose a meal
          subscription that works for you. Plan your meals
          daily, weekly or monthly, with the flexibility to
          skip a meal when plans change.
        </p>

        <div className="subscription-benefits">
          <span>✓ Daily, weekly and monthly plans</span>
          <span>✓ Choose your preferred meals</span>
          <span>✓ Flexible meal skipping</span>
        </div>

        <a href="#signup" className="primary-button">
          Explore Meal Plans <span>→</span>
        </a>
      </div>

      <div className="subscription-image">
        <img
          src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900"
          alt="Fresh homemade food bowl"
        />
        <div className="subscription-note">
          <span>♡</span>
          <div>
            <strong>Your everyday comfort</strong>
            <small>One meal at a time</small>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Subscription;
