import { Component, lazy, Suspense, useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Route, Routes, NavLink, useLocation } from "react-router-dom";
import './css/App.css';

const DataPortfolio = lazy(() => import("./pages/DataPortfolio"));
const PhotoPortfolio = lazy(() => import("./pages/PhotoPortfolio"));
const GamingPortfolio = lazy(() => import("./pages/GamingPortfolio"));
const ArtPortfolio = lazy(() => import("./pages/ArtPortfolio"));
const Home = lazy(() => import("./pages/Home"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));


class RouteErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error("A route failed to load:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="route-error" role="alert">
          <p>This page couldn't load. Please try another section.</p>
          <NavLink to="/">Return home</NavLink>
        </div>
      );
    }

    return this.props.children;
  }
}

function Navigation() {
  const location = useLocation();
  const [photosMenuOpen, setPhotosMenuOpen] = useState(false);

  useEffect(() => {
    setPhotosMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!photosMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setPhotosMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [photosMenuOpen]);

  return (
    <div id="topbar">
      <img 
        src={`${import.meta.env.BASE_URL}images/shrkshkk.png`} 
        alt="Logo" 
        className="logo" 
      />
      <nav id="navbar">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/art">
          Art
        </NavLink>
        <div className="photos-nav-dropdown">
          <NavLink
            to="/photos"
            className={({ isActive }) =>
              isActive || location.pathname === "/gaming" ? "active" : undefined
            }
          >
            Photos
          </NavLink>
          <button
            type="button"
            className={`photos-nav-toggle${photosMenuOpen ? " open" : ""}`}
            aria-label="Toggle photo pages"
            aria-expanded={photosMenuOpen}
            aria-controls="photos-nav-menu"
            onClick={() => setPhotosMenuOpen((open) => !open)}
          >
            <ChevronDown size={14} aria-hidden="true" />
          </button>
          {photosMenuOpen && (
            <div className="photos-nav-menu" id="photos-nav-menu">
              <NavLink to="/photos">Photography</NavLink>
              <NavLink to="/gaming">Gaming</NavLink>
            </div>
          )}
        </div>
        <NavLink to="/blog">
          Blog
        </NavLink>
        <NavLink to="/projects">
          Projects
        </NavLink>
      </nav>
    </div>
  );
}


function App() {
  const location = useLocation();

  useEffect(() => {
    const handleScroll = (event) => {
      const page = event.target;
      if (
        !(page instanceof HTMLElement) ||
        !page.matches(".main-page, .alt-page .background-container")
      ) {
        return;
      }
      const scrollPosition = page.scrollTop;
      const documentHeight = page.scrollHeight;
      const viewportHeight = page.clientHeight;
      const scrollFraction =
        documentHeight > viewportHeight
          ? scrollPosition / (documentHeight - viewportHeight)
          : 0;

      document.body.style.setProperty("--scroll", scrollFraction);

      const spinner = document.querySelector('.scroll-widget');
      if (spinner) {
        spinner.style.transform = `rotate(${scrollFraction * 360}deg)`;
      }
    };

    document.addEventListener("scroll", handleScroll, true);
    document.body.style.setProperty("--scroll", "0");

    return () => {
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, [location.pathname]);

  return (
    <div className="App">
      <div className="content">
        <div className="app">
          <Navigation />
          <img src={`${import.meta.env.BASE_URL}images/star.svg`} className="scroll-widget" alt="scroll" />
          <RouteErrorBoundary key={location.pathname}>
            <Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/art" element={<ArtPortfolio />} />
                <Route path="/photos" element={<PhotoPortfolio />} />
                <Route path="/gaming" element={<GamingPortfolio />} />
                <Route path="/projects" element={<DataPortfolio />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
              </Routes>
            </Suspense>
          </RouteErrorBoundary>
        </div>
      </div>
    </div>
  );
}

export default App;