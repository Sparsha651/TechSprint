"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { database } from "../lib/firebase";

const PropertyContext = createContext(null);

export function PropertyProvider({ children }) {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const propertiesRef = ref(database, "properties");
    console.log("CONNECTED DATABASE:", database.app.options.databaseURL);
console.log("READING PATH:", propertiesRef.toString());
    const unsubscribe = onValue(
      propertiesRef,
      (snapshot) => {
        const data = snapshot.val() || {};
        console.log("LATEST FIREBASE DATA:", JSON.stringify(data));

        const propertyList = Object.entries(data).map(
          ([id, property]) => ({
            ...property,
            id: property.id ?? Number(id),
          })
        );

        setProperties(propertyList);
        setLoading(false);
        setError("");
      },
      (err) => {
        console.error("Firebase error:", err);
        setError("Unable to load properties.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return (
    <PropertyContext.Provider
      value={{ properties, setProperties, loading, error }}
    >
      {children}
    </PropertyContext.Provider>
  );
}

export function useProperties() {
  const context = useContext(PropertyContext);

  if (!context) {
    throw new Error(
      "useProperties must be used inside PropertyProvider"
    );
  }

  return context;
}