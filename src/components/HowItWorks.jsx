
const steps = [
  {
    number: "01",
    icon: "⌕",
    title: "Discover",
    description: "Find home cooks and homemade meals available near you."
  },
  {
    number: "02",
    icon: "♡",
    title: "Choose",
    description: "Explore menus and pick the meals that you love."
  },
  {
    number: "03",
    icon: "◷",
    title: "Schedule",
    description: "Order now or choose a convenient delivery time."
  },
  {
    number: "04",
    icon: "⌂",
    title: "Enjoy",
    description: "Sit back and enjoy the comfort of homemade food."
  }
];

function HowItWorks() {
  return (
    <section className="section how-section" id="how-it-works">
      <div className="section-heading centered-heading">
        <span className="eyebrow">SIMPLE AS IT SHOULD BE</span>
        <h2>Homemade goodness, <span>made easy.</span></h2>
        <p>Four simple steps between you and your next favourite meal.</p>
      </div>

      <div className="steps-grid">
        {steps.map((step) => (
          <div className="step-card" key={step.number}>
            <div className="step-top">
              <span className="step-icon">{step.icon}</span>
              <span className="step-number">{step.number}</span>
            </div>

            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;
