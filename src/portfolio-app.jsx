import { useCallback, useState } from "react";
import Preloader from "./components/loading/portfolio-preloader";
import AppRouter from "./routes/app-router";
import { AppReadyProvider } from "./context/app-ready-context";

/* ============================================================================
 *  APP: App.jsx
 *  Objetivo: controlar preloader inicial y montar el sistema de rutas
 * ========================================================================== */

function App() {
  const [loading, setLoading] = useState(true);
  const finishLoading = useCallback(() => setLoading(false), []);

  return (
    <AppReadyProvider value={!loading}>
      {loading ? <Preloader onFinish={finishLoading} /> : null}

      <div
        style={{
          opacity: loading ? 0 : 1,
          transition: "opacity 0.7s ease",
        }}
      >
        <AppRouter />
      </div>
    </AppReadyProvider>
  );
}

export default App;
