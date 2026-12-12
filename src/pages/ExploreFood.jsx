
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import "./ExploreFood.css";
import Footer from "../components/Footer";

const categories = [
  "All",
  "South Indian",
  "North Indian",
  "Healthy",
  "Snacks",
  "Sweets"
];

const meals = [
  {
    id: 1,
    name: "Homestyle South Indian Meals",
    cook: "Amma's Kitchen",
    category: "South Indian",
    price: 120,
    rating: "4.9",
    time: "30–40 min",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700"
  },
  {
    id: 2,
    name: "Traditional Veg Thali",
    cook: "Lakshmi's Homemade",
    category: "North Indian",
    price: 150,
    rating: "4.8",
    time: "35–45 min",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700"
  },
  {
    id: 3,
    name: "Fresh Healthy Bowl",
    cook: "Green Spoon Kitchen",
    category: "Healthy",
    price: 110,
    rating: "4.7",
    time: "20–30 min",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700"
  },
  {
    id: 4,
    name: "Homemade Snacks",
    cook: "Anu's Kitchen",
    category: "Snacks",
    price: 80,
    rating: "4.8",
    time: "20–30 min",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700"
  }
];

const cooks = [
  {
    id: "amma-kitchen",
    name: "Amma's Kitchen",
    speciality: "Traditional South Indian food",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=700",
    tag: "Traditional Favourite",
    plans: "Daily & Monthly Plans",
    accent: "spice"
  },
  {
    id: "lakshmi-homemade",
    name: "Lakshmi's Homemade",
    speciality: "Authentic homemade meals",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1556911261-6bd341186b2f?w=700",
    tag: "Made with Love",
    plans: "Weekly & Monthly Plans",
    accent: "leaf"
  },
  {
    id: "anus-kitchen",
    name: "Anu's Kitchen",
    speciality: "Snacks and traditional recipes",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=700",
    tag: "Homemade Specials",
    plans: "Daily & Weekly Plans",
    accent: "flower"
  }
];

function ExploreFood() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredMeals = meals.filter((meal) => {
    const matchesCategory =
      activeCategory === "All" ||
      meal.category === activeCategory;

    const matchesSearch =
      meal.name.toLowerCase().includes(search.toLowerCase()) ||
      meal.cook.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="explore-page">

      {/* NAVBAR */}
      <nav className="explore-navbar">
        <Link to="/" className="explore-logo">
          <img src="/images/Cooknest-icon.png" alt="CookNest" />
          <span>Cook<span>Nest</span>.</span>
        </Link>

        <div className="explore-nav-links">
          <a href="#meals">Explore Food</a>
          <a href="#cooks">Home Cooks</a>
          <a href="#meals">Popular Meals</a>
        </div>

        <div className="explore-nav-actions">
          <button className="cart-button" aria-label="Shopping cart">
            ♧
          </button>
          <button className="profile-button">P</button>
        </div>
      </nav>

      {/* WELCOME BANNER */}
      <section className="explore-welcome">
        <motion.div
          className="welcome-content"
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="explore-eyebrow">
            YOUR DAILY DOSE OF HOMEMADE HAPPINESS
          </span>

          <h1>
            Craving something
            <br />
            <span>made with love?</span>
          </h1>

          <p>
            Discover delicious homemade meals prepared by
            passionate cooks near you.
          </p>

          <div className="location-label">
            <span>⌖</span>
            Delivering near you
            <button>Change</button>
          </div>
        </motion.div>

        <motion.div
          className="welcome-image"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
            alt="Delicious homemade food"
          />
          <div className="welcome-image-note">
            ♡ Freshly prepared, just for you
          </div>
        </motion.div>
      </section>

      {/* SEARCH */}
      <section className="explore-search-section">
        <div className="explore-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search for meals or home cooks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="explore-section category-showcase">
        <div className="category-content">
          <div className="explore-section-heading">
            <div>
              <span className="explore-eyebrow">
                FIND YOUR FAVOURITE
              </span>
              <h2>Explore by category</h2>
            </div>
            <p>A little something for every craving.</p>
          </div>

          <div className="food-category-list">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category
                    ? "food-category active"
                    : "food-category"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          className="category-animation"
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="/images/cooknest-cooking.gif"
            alt="Homemade food being prepared"
          />
          <div className="animation-caption">
            <span>♡</span> A little love in every recipe
          </div>
        </motion.div>
      </section>

      {/* POPULAR MEALS */}
      <section className="explore-section meals-section" id="meals">
        <div className="explore-section-heading">
          <div>
            <span className="explore-eyebrow">MADE FRESH WITH LOVE</span>
            <h2>Popular homemade meals</h2>
          </div>
          <p>Discover what people are loving today.</p>
        </div>

        <div className="meal-grid">
          {filteredMeals.map((meal, index) => (
            <motion.article
              className="meal-card"
              key={meal.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -7 }}
            >
              <div className="meal-image">
                <img src={meal.image} alt={meal.name} />
                <span className="meal-rating">★ {meal.rating}</span>
              </div>

              <div className="meal-details">
                <span className="meal-category">{meal.category}</span>
                <h3>{meal.name}</h3>
                <p>{meal.cook}</p>

                <div className="meal-card-bottom">
                  <strong>₹{meal.price}</strong>
                  <span>{meal.time}</span>
                </div>

                <button className="add-meal-button">
                  Explore meal <span>→</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {filteredMeals.length === 0 && (
          <p className="no-meals">
            No meals found. Try another search or category.
          </p>
        )}
      </section>

      {/* FEATURED HOME COOKS */}
      <section className="cooks-section" id="cooks">

        <div className="cooks-heading">
          <div>
            <span className="explore-eyebrow">
              THE HEART OF COOKNEST
            </span>

            <h2>Meet the hands behind your meals</h2>

            <p>
              Every kitchen has a story. Discover the people
              who make homemade food special.
            </p>
          </div>

        <Link
  to="/home-cooks"
  className="meet-cook-link cooks-section-link"
>
  Explore All Home Cooks →
</Link>
        </div>

        <div className="cook-grid">

          {cooks.map((cook, index) => (
            <motion.article
              className={`cook-card cook-${cook.accent}`}
              key={cook.id}
              initial={{
                opacity: 0,
                y: 45,
                rotate: index % 2 === 0 ? -3 : 3
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                rotate: 0
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: "easeOut"
              }}
              whileHover={{
                y: -12,
                rotate: index % 2 === 0 ? -1 : 1,
                transition: { duration: 0.3 }
              }}
            >

              {/* Decorative floating elements */}
              <span className="cook-decoration cook-decoration-one">
                ✦
              </span>

              <span className="cook-decoration cook-decoration-two">
                ♡
              </span>

              {/* Cook photograph */}
              <div className="cook-photo-wrap">
                <div className="cook-photo">
                  <img src={cook.image} alt={cook.name} />
                </div>

                <span className="cook-tag">
                  {cook.tag}
                </span>

                <span className="cook-rating">
                  ★ {cook.rating}
                </span>
              </div>

              {/* Layered information panel */}
              <div className="cook-info">
                <span className="cook-speciality-label">
                  HOME CHEF
                </span>

                <h3>{cook.name}</h3>

                <p>{cook.speciality}</p>

                <div className="cook-plan">
                  <span>♡</span>
                  {cook.plans}
                </div>

                <Link
                  to={`/home-cooks/${cook.id}`}
                  className="meet-cook-link"
                >
                  Meet this Cook
                  <span>→</span>
                </Link>
              </div>

            </motion.article>
          ))}

        </div>
      </section>

      {/* REUSABLE LANDING PAGE FOOTER */}
      <Footer />

    </div>
  );
}

export default ExploreFood;
