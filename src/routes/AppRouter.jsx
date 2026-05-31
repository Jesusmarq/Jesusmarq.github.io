import { Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { HomePage, NotFoundPage, ProjectDetailPage } from "../pages";

/* ============================================================================
 *  ROUTER: AppRouter.jsx
 *  Objetivo: centralizar las rutas principales del portafolio
 * ========================================================================== */

const RouteLoader = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050816] text-white">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-300">
          Loading
        </p>

        <div className="mx-auto mt-5 h-10 w-10 animate-spin rounded-full border border-white/10 border-t-amber-300" />
      </div>
    </div>
  );
};

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/projects/:slug" element={<ProjectDetailPage />} />

          <Route path="/home" element={<Navigate to="/" replace />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRouter;