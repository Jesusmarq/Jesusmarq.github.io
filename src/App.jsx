import { useState } from "react";
import Preloader from "./components/Preloader/Preloader";
import AppRouter from "./routes/AppRouter";

/* ============================================================================
 *  APP: App.jsx
 *  Objetivo: controlar preloader inicial y montar el sistema de rutas
 * ========================================================================== */

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading ? <Preloader onFinish={() => setLoading(false)} /> : null}

      <div
        style={{
          opacity: loading ? 0 : 1,
          transition: "opacity 0.7s ease",
        }}
      >
        <AppRouter />
      </div>
    </>
  );
}

export default App;