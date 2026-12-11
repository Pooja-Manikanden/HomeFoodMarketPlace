
import React from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero" id="home">

      {/* LEFT CONTENT */}
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: -45 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <span className="eyebrow">
          HOMEMADE WITH LOVE
        </span>

        <h1>
          The comfort of
          <br />
          home, <span>served</span>
          <br />
          <span>fresh.</span>
        </h1>

        <p>
          Discover delicious homemade meals prepared
          by passionate home cooks near you. Enjoy the
          warmth of home-cooked food, wherever you are.
        </p>

        <div className="hero-buttons">
          <button
            className="primary-button"
            onClick={() => navigate("/login")}
          >
            Explore Homemade Food <span>→</span>
          </button>

          <a href="#how-it-works" className="secondary-button">
            How it works
          </a>
        </div>

        <div className="hero-note">
          <span className="note-icon">♡</span>
          <span>Made with care, served with love.</span>
        </div>
      </motion.div>

      {/* RIGHT FOOD VISUAL */}
      <motion.div
        className="hero-image cinematic-hero"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.2 }}
      >
        <div className="food-glow" />

        {/* Main food photograph */}
        <motion.div
          className="hero-food-frame"
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <img
            src="/images/indian-homemade-food.jpg"
            alt="Fresh homemade Indian meal"
            className="hero-food-image"
          />
        </motion.div>

        {/* Animated steam */}
        <div className="steam-container">
          <motion.span
            className="steam steam-one"
            animate={{ y: [-5, -35], opacity: [0, 0.7, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeOut"
            }}
          />
          <motion.span
            className="steam steam-two"
            animate={{ y: [-5, -40], opacity: [0, 0.6, 0] }}
            transition={{
              duration: 3.5,
              delay: 1,
              repeat: Infinity,
              ease: "easeOut"
            }}
          />
          <motion.span
            className="steam steam-three"
            animate={{ y: [-5, -32], opacity: [0, 0.6, 0] }}
            transition={{
              duration: 3,
              delay: 1.5,
              repeat: Infinity,
              ease: "easeOut"
            }}
          />
        </div>

        {/* Floating decorative ingredients */}
        <motion.span
          className="floating-ingredient ingredient-one"
          animate={{ y: [0, -15, 0], rotate: [0, 25, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          🌿
        </motion.span>

        <motion.span
          className="floating-ingredient ingredient-two"
          animate={{ y: [0, 12, 0], rotate: [0, -20, 0] }}
          transition={{ duration: 4.5, repeat: Infinity }}
        >
          ✦
        </motion.span>

        {/* Food information */}
        <motion.div
          className="image-label"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <span className="label-icon">♡</span>
          <div>
            <strong>Freshly homemade</strong>
            <small>Just like home cooking</small>
          </div>
        </motion.div>

        <div className="hero-stamp">
          MADE WITH
          <br />
          LOVE
        </div>
      </motion.div>

    </section>
  );
}

export default Hero;
