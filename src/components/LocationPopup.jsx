
import { useState } from "react";
import { useLocationContext } from "../context/LocationContext";
import "./LocationPopup.css";

function LocationPopup({ onContinue }) {
  const { requestLocation, saveManualLocation } = useLocationContext();

  const [showManual, setShowManual] = useState(false);
  const [area, setArea] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAllowLocation() {
    setError("");
    setLoading(true);

    try {
      await requestLocation();
      onContinue();
    } catch (err) {
      if (err.code === 1) {
        setError("Location permission was denied. You can enter your area manually.");
      } else {
        setError("We couldn't retrieve your location. Please try again or enter it manually.");
      }
    } finally {
      setLoading(false);
    }
  }

  function handleManualSubmit(e) {
    e.preventDefault();

    if (!area.trim()) {
      setError("Please enter your area or PIN code.");
      return;
    }

    saveManualLocation(area);
    onContinue();
  }

  return (
    <div className="location-overlay">
      <div className="location-popup">

        <button
          className="location-close"
          onClick={onContinue}
          aria-label="Close location popup"
        >
          ×
        </button>

        <div className="location-icon">
          <span>⌖</span>
        </div>

        <span className="location-eyebrow">
          WELCOME TO COOKNEST
        </span>

        <h2>Find homemade food near you!</h2>

        <p className="location-description">
          Allow CookNest to access your location and discover
          home cooks and freshly prepared meals in your neighbourhood.
        </p>

        <div className="location-benefits">
          <p>♡ Discover nearby home cooks</p>
          <p>♡ Find meals available in your area</p>
          <p>♡ Explore nearby meal subscriptions</p>
        </div>

        {!showManual ? (
          <>
            <button
              className="allow-location-button"
              onClick={handleAllowLocation}
              disabled={loading}
            >
              {loading ? "Finding your location..." : "Allow location access"}
            </button>

            <button
              className="manual-location-button"
              onClick={() => {
                setShowManual(true);
                setError("");
              }}
            >
              I'll choose my location manually
            </button>
          </>
        ) : (
          <form onSubmit={handleManualSubmit} className="manual-location-form">
            <label htmlFor="manual-area">
              Enter your area or PIN code
            </label>

            <input
              id="manual-area"
              type="text"
              placeholder="Example: Anna Nagar, Madurai"
              value={area}
              onChange={(e) => setArea(e.target.value)}
            />

            <button type="submit" className="allow-location-button">
              Save location
            </button>

            <button
              type="button"
              className="manual-location-button"
              onClick={() => setShowManual(false)}
            >
              Back
            </button>
          </form>
        )}

        {error && (
          <p className="location-error" role="alert">
            {error}
          </p>
        )}

        <button
          className="skip-location-button"
          onClick={onContinue}
        >
          Skip for now
        </button>

        <p className="location-note">
          You can change your delivery location later.
        </p>

      </div>
    </div>
  );
}

export default LocationPopup;
