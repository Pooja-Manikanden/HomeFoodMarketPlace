import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import Footer from "../components/Footer";
import { useLocationContext } from "../context/LocationContext";
import "./HomeCooks.css";

// Temporary demonstration data.
// Later, this will come from the backend seller records.
const demoCooks = [
  {
    _id: "cook1",
    name: "Amma's Kitchen",
    rating: 4.9,
    reviews: "1.2k+",
    categories: ["South Indian", "Healthy"],
    description: "Traditional recipes, made with love.",
    distance: "Nearby",
    availability: "Active today",
    profileImage: null,
    menuImages: []
  },
  {
    _id: "cook2",
    name: "Priya's Home Meals",
    rating: 4.8,
    reviews: "856",
    categories: ["North Indian", "Tiffin"],
    description: "Wholesome meals for a healthier you.",
    distance: "Nearby",
    availability: "Active today",
    profileImage: null,
    menuImages: []
  },
  {
    _id: "cook3",
    name: "Lakshmi's Kitchen",
    rating: 4.7,
    reviews: "720",
    categories: ["Home Style", "Snacks"],
    description: "Taste the tradition in every bite.",
    distance: "Nearby",
    availability: "Active today",
    profileImage: null,
    menuImages: []
  }
];

const categories = [
  "All Categories",
  "South Indian",
  "North Indian",
  "Healthy",
  "Tiffin",
  "Snacks",
  "Home Style"
];

function HomeCooks() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");

  const locationContext = useLocationContext();
  const location = locationContext?.location;

  const locationLabel =
    location?.area ||
    (location?.type === "gps" ? "Your location" : "Choose location");

  const filteredCooks = useMemo(() => {
    return demoCooks.filter((cook) => {
      const matchesSearch =
        cook.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cook.categories.some((category) =>
          category.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesCategory =
        selectedCategory === "All Categories" ||
        cook.categories.includes(selectedCategory);

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="home-cooks-page">

      {/* NAVBAR */}
      <header className="hc-navbar">
        <Link to="/" className="hc-brand">
          <img src="/images/Cooknest-icon.png" alt="CookNest" />
          <span>Cook<span>Nest</span>.</span>
        </Link>

        <nav className="hc-nav-links">
          <Link to="/">Home</Link>
          <Link to="/explore">Explore Food</Link>
          <Link to="/home-cooks" className="active">Home Cooks</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="hc-nav-right">
          <div className="hc-location">
            <span>⌖</span>
            <span>{locationLabel}</span>
          </div>
          <Link to="/profile" className="hc-user-icon">P</Link>
        </div>
      </header>

      {/* HERO */}
      <section className="hc-hero">
        <div className="hc-hero-decoration hc-leaf-one">✿</div>
        <div className="hc-hero-decoration hc-heart">♡</div>

        <div className="hc-hero-copy">
          <p className="hc-eyebrow">MADE WITH LOVE, SERVED WITH CARE</p>
          <h1>Meet Our<br />Home Cooks</h1>
          <p>Homemade with love, just for you.</p>
          <span className="hc-hero-underline"></span>
        </div>

        <div className="hc-hero-photo">
          {demoCooks[0]?.profileImage ? (
            <img
              src={demoCooks[0].profileImage}
              alt="Featured home cook"
            />
          ) : (
            <div className="hc-photo-placeholder">
              <span className="hc-placeholder-icon">♡</span>
              <span>Home cook photograph</span>
              <small>Seller profile image will appear here</small>
            </div>
          )}
        </div>

        <div className="hc-hero-tagline">
          <span>Real Home Food.</span>
          <span>Real People.</span>
        </div>
      </section>

      {/* SEARCH AND FILTERS */}
      <section className="hc-search-section">
        <div className="hc-search-box">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search by name or speciality..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="hc-filter-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <div className="hc-area-filter">
          <span>⌖</span>
          <span>{locationLabel}</span>
        </div>

        <button
          className="hc-search-button"
          onClick={() => {
            // Search is applied automatically as you type.
          }}
        >
          <span>⌕</span> Search
        </button>
      </section>

      {/* HOME COOK CARDS */}
      <section className="hc-cooks-section">
        <div className="hc-section-heading">
          <div>
            <p className="hc-eyebrow">COOKED WITH HEART</p>
            <h2>Discover Home Cooks</h2>
          </div>
          <span>{filteredCooks.length} home cooks</span>
        </div>

        {filteredCooks.length > 0 ? (
          <div className="hc-cooks-grid">
            {filteredCooks.map((cook, index) => (
              <motion.article
                className="hc-cook-card"
                key={cook._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
              >
                <div className="hc-cook-image">
                  {cook.profileImage ? (
                    <img src={cook.profileImage} alt={cook.name} />
                  ) : (
                    <div className="hc-image-placeholder">
                      <span>♡</span>
                      <small>Cook's photo</small>
                    </div>
                  )}

                  {index === 0 && (
                    <span className="hc-card-badge">★ Top Rated</span>
                  )}
                </div>

                <div className="hc-cook-info">
                  <h3>{cook.name}</h3>

                  <p className="hc-rating">
                    <span>★</span>
                    <strong>{cook.rating}</strong>
                    <small>({cook.reviews} reviews)</small>
                  </p>

                  <div className="hc-category-tags">
                    {cook.categories.map((category) => (
                      <span key={category}>{category}</span>
                    ))}
                  </div>

                  <p className="hc-cook-description">
                    {cook.description}
                  </p>

                  <div className="hc-cook-meta">
                    <span>⌖ {cook.distance}</span>
                    <span>◷ {cook.availability}</span>
                  </div>

                  <div className="hc-food-thumbnails">
                    {[0, 1, 2].map((item) => (
                      <div className="hc-food-thumb" key={item}>
                        {cook.menuImages?.[item] ? (
                          <img
                            src={cook.menuImages[item]}
                            alt={`${cook.name} menu item ${item + 1}`}
                          />
                        ) : (
                          <span>Food photo</span>
                        )}
                      </div>
                    ))}
                  </div>

                  <Link
                    to={`/home-cooks/${cook._id}`}
                    className="hc-profile-button"
                  >
                    View Profile <span>→</span>
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="hc-empty-state">
            <span>♡</span>
            <h3>No home cooks found</h3>
            <p>Try another name or category.</p>
          </div>
        )}
      </section>

      {/* BOTTOM PROMOTIONAL BANNER */}
      <section className="hc-promo-banner">
        <div className="hc-promo-pot">♨</div>
        <div className="hc-promo-copy">
          <h2>Craving something special?</h2>
          <p>Explore more home cooks and discover food made with love!</p>
        </div>
        <Link to="/home-cooks" className="hc-promo-button">
          Explore All Home Cooks <span>→</span>
        </Link>
        <span className="hc-promo-leaf">✿</span>
      </section>

      {/* EXISTING COOKNEST FOOTER */}
      <Footer />

    </div>
  );
}

export default HomeCooks;