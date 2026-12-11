
const categories = [
  {
    name: "Breakfast",
    description: "Start your day right",
    image: "photo-1533089860892-a7c6f0a88666"
  },
  {
    name: "Lunch",
    description: "Comfort in every meal",
    image: "photo-1547592180-85f173990554"
  },
  {
    name: "Dinner",
    description: "End your day deliciously",
    image: "photo-1512621776951-a57141f2eefd"
  },
  {
    name: "Snacks",
    description: "Little bites of happiness",
    image: "photo-1601050690597-df0568f70950"
  }
];

function Categories() {
  return (
    <section className="section categories-section" id="categories">
      <div className="section-heading">
        <div>
          <span className="eyebrow">EXPLORE THE MENU</span>
          <h2>
            Something delicious <span>for every moment.</span>
          </h2>
        </div>

        <p>
          From morning favourites to comforting dinners,
          discover food made with a homemade touch.
        </p>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <a
            href="/login"
            className="category-card"
            key={category.name}
          >
            <img
              src={`https://images.unsplash.com/${category.image}?w=700`}
              alt={category.name}
            />

            <div className="category-overlay">
              <div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>

              <span className="category-arrow">↗</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Categories;
