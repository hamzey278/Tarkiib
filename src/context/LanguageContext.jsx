import { createContext, useContext, useState, useEffect } from "react";
import { translations } from "../data/translations";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [currentLanguage, setCurrentLanguage] = useState(() => {
    const saved = localStorage.getItem("language");
    return saved === "so" ? "so" : "en";
  });

  useEffect(() => {
    localStorage.setItem("language", currentLanguage);
  }, [currentLanguage]);

  const toggleLanguage = () => {
    setCurrentLanguage((prev) => (prev === "en" ? "so" : "en"));
  };

  // Helper to fetch translated text from dot-notated keys (e.g., 'nav.home')
  const t = (key, fallbackText) => {
    try {
      const keys = key.split(".");
      let value = translations[currentLanguage];
      
      for (const k of keys) {
        if (value && value[k] !== undefined) {
          value = value[k];
        } else {
          let fallbackValue = translations["en"];
          for (const fk of keys) {
            if (fallbackValue && fallbackValue[fk] !== undefined) {
              fallbackValue = fallbackValue[fk];
            } else {
              fallbackValue = null;
              break;
            }
          }
          return fallbackValue || fallbackText || key;
        }
      }
      
      return value || fallbackText || key;
    } catch (e) {
      return fallbackText || key;
    }
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, setCurrentLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
