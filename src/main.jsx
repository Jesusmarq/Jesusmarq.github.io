import React from "react";
import ReactDOM from "react-dom/client";
import App from "./portfolio-app";
import "./styles/globals.css";
import { LanguageProvider } from "./context/language-context.jsx";

/* ============================================================================
 *  ENTRYPOINT: main.jsx
 *  Objetivo: montar React y proveedores globales
 * ========================================================================== */

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </React.StrictMode>,
);
