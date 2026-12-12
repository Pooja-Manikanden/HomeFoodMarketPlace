
import { Routes, Route } from "react-router-dom";
import { motion } from "motion/react";
import { LocationProvider } from "./context/LocationContext";
import HomeCooks from "./pages/HomeCooks";
import Register from "./pages/Register";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import HowItWorks from "./components/HowItWorks";
import Subscription from "./components/Subscription";
import SellerSection from "./components/SellerSection";
import Footer from "./components/Footer";

import Login from "./pages/Login";
import ExploreFood from "./pages/ExploreFood";

function LandingPage() {
  const reveal = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" }
    }
  };

  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero />

        <motion.div variants={reveal} initial="hidden"
          whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
          <Categories />
        </motion.div>

        <motion.div variants={reveal} initial="hidden"
          whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
          <HowItWorks />
        </motion.div>

        <motion.div variants={reveal} initial="hidden"
          whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
          <Subscription />
        </motion.div>

        <motion.div variants={reveal} initial="hidden"
          whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
          <SellerSection />
        </motion.div>
      </main>

      <Footer />
    </div>

  );
}

function App() {
  return (
    <LocationProvider>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/explore" element={<ExploreFood />} />
        <Route path="/home-cooks" element={<HomeCooks />} />
      </Routes>
    </LocationProvider>
  );
  
}

export default App;
