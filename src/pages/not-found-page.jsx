import { Link } from "react-router-dom";
import MainLayout from "../components/layout/main-layout";
import { useLanguage } from "../context/language-context";

/* ============================================================================
 *  PAGINA: NotFoundPage.jsx
 *  Objetivo: vista provisional para rutas no encontradas
 * ========================================================================== */

const NotFoundPage = () => {
  const { isEnglish } = useLanguage();

  return (
    <MainLayout>
      <section className="section-container flex min-h-[70vh] items-center justify-center py-24">
        <div className="max-w-2xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-amber-300">
            404
          </p>

          <h1 className="text-5xl font-black uppercase leading-none text-white md:text-7xl">
            {isEnglish ? "Page not found" : "Página no encontrada"}
          </h1>

          <p className="mt-6 text-base leading-7 text-white/60">
            {isEnglish
              ? "The route you are trying to open does not exist or may have changed."
              : "La ruta que intentas abrir no existe o pudo haber cambiado."}
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex rounded-full border border-amber-300/25 bg-black/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.22em] text-amber-300 transition hover:bg-amber-300/10"
          >
            {isEnglish ? "Back to home" : "Volver al inicio"}
          </Link>
        </div>
      </section>
    </MainLayout>
  );
};

export default NotFoundPage;
