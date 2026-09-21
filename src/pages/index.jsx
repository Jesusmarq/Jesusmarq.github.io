import { lazy } from "react";

/* ============================================================================
 *  INDICE: pages/index.jsx
 *  Objetivo: centralizar imports lazy de las paginas
 * ========================================================================== */

export const HomePage = lazy(() => import("./home-page"));
export const ProjectDetailPage = lazy(() => import("./project-detail-page"));
export const NotFoundPage = lazy(() => import("./not-found-page"));
