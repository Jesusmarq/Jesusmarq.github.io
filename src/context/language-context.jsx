/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from "react";

/* ============================================================================
 *  CONTEXTO: LanguageContext.jsx
 *  Objetivo: manejar idioma global para toda la página
 * ========================================================================== */

const LanguageContext = createContext(null);

export const LANGUAGES = {
  EN: "en",
  ES: "es",
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("portfolio_language") || LANGUAGES.EN;
  });

  useEffect(() => {
    localStorage.setItem("portfolio_language", language);
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((current) =>
      current === LANGUAGES.EN ? LANGUAGES.ES : LANGUAGES.EN,
    );
  };

  const value = useMemo(
    () => ({
      language,
      isEnglish: language === LANGUAGES.EN,
      isSpanish: language === LANGUAGES.ES,
      toggleLanguage,
      setLanguage,
    }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage debe usarse dentro de LanguageProvider");
  }

  return context;
}
