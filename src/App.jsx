import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, NavLink, useLocation } from "react-router-dom";
import './css/App.css';

const DataPortfolio = lazy(() => import("./pages/DataPortfolio"));
const PhotoPortfolio = lazy(() => import("./pages/PhotoPortfolio"));
const ArtPortfolio = lazy(() => import("./pages/ArtPortfolio"));
const Home = lazy(() => import("./pages/Home"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));


function Navigation() {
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
        <NavLink to="/photos">
          Photos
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
          <Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/art" element={<ArtPortfolio />} />
              <Route path="/photos" element={<PhotoPortfolio />} />
              <Route path="/projects" element={<DataPortfolio />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
            </Routes>
          </Suspense>
        </div>
      </div>
    </div>
  );
}

export default App;