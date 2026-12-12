
import { createContext, useContext, useState } from "react";

const LocationContext = createContext();

export function LocationProvider({ children }) {
  const [location, setLocation] = useState(() => {
    const savedLocation = localStorage.getItem("cooknestLocation");
    return savedLocation ? JSON.parse(savedLocation) : null;
  });

  function saveLocation(locationData) {
    setLocation(locationData);
    localStorage.setItem(
      "cooknestLocation",
      JSON.stringify(locationData)
    );
  }

  function requestLocation() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Location is not supported by this browser."));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const locationData = {
            type: "gps",
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          };

          saveLocation(locationData);
          resolve(locationData);
        },
        (error) => {
          reject(error);
        },
        {
  enableHighAccuracy: false,
  timeout: 30000,
  maximumAge: 300000
}
      );
    });
  }

  function saveManualLocation(area) {
    const locationData = {
      type: "manual",
      area: area.trim()
    };

    saveLocation(locationData);
    return locationData;
  }

  return (
    <LocationContext.Provider
      value={{
        location,
        requestLocation,
        saveManualLocation
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocationContext() {
  return useContext(LocationContext);
}
