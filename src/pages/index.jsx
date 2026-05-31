import { lazy } from "react";

/* ============================================================================
 *  INDICE: pages/index.jsx
 *  Objetivo: centralizar imports lazy de las paginas
 * ========================================================================== */

export const HomePage = lazy(() => import("./HomePage"));
export const ProjectDetailPage = lazy(() => import("./ProyectDetailPage"));
export const NotFoundPage = lazy(() => import("./NotFoundPage"));