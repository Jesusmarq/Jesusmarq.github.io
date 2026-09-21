import Navbar from "./site-navbar";
import Footer from "./site-footer";
import ScrollRail from "./scroll-rail";
import { ActiveSectionProvider } from "../../context/active-section-context";

const MainLayout = ({ children, showScrollRail = true, trackSections = showScrollRail }) => {
  return (
    <ActiveSectionProvider enabled={trackSections}>
      <div className="min-h-screen text-white">
        <Navbar />
        {showScrollRail ? <ScrollRail /> : null}
        <main>{children}</main>
        <Footer />
      </div>
    </ActiveSectionProvider>
  );
};

export default MainLayout;
