import { Link } from "react-router-dom";
import { useEffect } from "react";
import garlicStill from "../../images/assets/garlic/still.png";
import garlicScream from "../../images/assets/garlic/scream.png";
import aboutPortrait from "../../images/assets/me.jpg";

const homepageCollageImages = [
  "images/photos/alley.jpg",
  "images/art/bridge.jpg",
  "images/photos/windmill.jpg",
  "images/art/icelake.jpg",
  "images/photos/montreal.jpg",
  "images/art/tangyuan.jpg",
  "images/photos/olympic.jpg",
  "images/assets/dither/coaster2.png",
  "images/photos/schweiz.jpg",
];
const homepageCollageTiles = Array.from(
  { length: 72 },
  (_, index) => homepageCollageImages[index % homepageCollageImages.length],
);

function Home() {
  useEffect(() => {
    const model = document.querySelector("#dile");
    if (!model) return undefined;

    const loadModelViewer = () => {
      import("@google/model-viewer").catch((error) => {
        console.error("Could not load the 3D model viewer:", error);
      });
    };

    if (!("IntersectionObserver" in window)) {
      loadModelViewer();
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          loadModelViewer();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(model);

    return () => observer.disconnect();
  }, []);

  // ========================== Animation for Scroll Gallery =======================
  useEffect(() => {
    const scrollRoot = document.querySelector(".main-page");
    const photos = document.querySelectorAll(".scroll-fade");

    if (!scrollRoot || photos.length === 0) return undefined;

    if (!("IntersectionObserver" in window)) {
      photos.forEach((photo) => photo.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
      },
      {
        root: scrollRoot,
        threshold: 0.15,
      },
    );

    photos.forEach((photo) => observer.observe(photo));

    return () => observer.disconnect();
  }, []);

  // ========================== Hero Scroll Effect ================================
  useEffect(() => {
    const scrollRoot = document.querySelector(".main-page");
    const slogan = document.querySelector(".hero-slogan");

    if (!scrollRoot || !slogan) return undefined;

    let frameId = null;

    const updateSlogan = () => {
      frameId = null;
      const offset = scrollRoot.scrollTop * 0.55;
      slogan.style.setProperty("--parallax-y", `${offset}px`);
    };

    const handleScroll = () => {
      if (frameId === null) {
        frameId = requestAnimationFrame(updateSlogan);
      }
    };

    updateSlogan();
    scrollRoot.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      scrollRoot.removeEventListener("scroll", handleScroll);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, []);

  // ========================== Animation for Text =================================
  useEffect(() => {
    const hiddenElements = document.querySelectorAll(
      ".animate-lnos-text, .animate-lnos-text-2, .animate-lnos-text-3, .animate-about, .animate-about-2"
    );
    const scrollRoot = document.querySelector(".main-page");
    if (!scrollRoot) return undefined;

    hiddenElements.forEach((el) => el.classList.add("hidden"));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        requestAnimationFrame(() => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          } else {
            entry.target.classList.remove("show");
          }
        });
      });
    }, { root: scrollRoot });

    hiddenElements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="main-page">
      {/* Background container */}
      <div className="background-container" id="main">
        {/* Hero Text */}
        <h1 className="hero-slogan">
          <span>welcome</span>
          <span lang="fr">bienvenue</span>
          <span>қош келдің</span>
        </h1>


        {/* Compass Navigation */}
        <div className="compass-container">
          <div className="center-logo">
            <img
              src={`${import.meta.env.BASE_URL}images/spin.gif`}
              alt="My Logo"
            />
          </div>
          <div className="option option-north">
            <Link to="/art">
              <img
                src={`${import.meta.env.BASE_URL}images/art/lake.jpg`}
                alt="ART"
              />
              <span>art</span>
            </Link>
          </div>
          <div className="option option-south">
            <Link to="/projects">
              <img
                src={`${import.meta.env.BASE_URL}images/shark.png`}
                alt="PROJECTS"
              />
              <span>projects</span>
            </Link>
          </div>
          <div className="option option-east">
            <a
              href="https://www.linkedin.com/in/edward-lu-4833781b4/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={`${import.meta.env.BASE_URL}images/dumpling.png`}
                alt="CV"
              />
              <span>cv</span>
            </a>
          </div>
          <div className="option option-west">
            <a
              href="#intro-container"
              className="scroll-to-intro"
              onClick={(event) => {
                event.preventDefault();
                document.getElementById("intro-container")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
            >
              <img
                src={`${import.meta.env.BASE_URL}images/krab.png`}
                alt="ABOUT"
              />
              <span>about</span>
            </a>
          </div>
        </div>

        {/* Scroll Arrow */}
        <div
          className="scroll-arrow"
          id="scrollArrow"
          role="button"
          tabIndex={0}
          aria-label="Scroll to introduction"
          onClick={() => document.querySelector("#main-page-container")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          })}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              document.querySelector("#main-page-container")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }
          }}
        >
          <svg
            width="50"
            height="50"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="butt"
            strokeLinejoin="miter"
            xmlns="https://www.w3.org/2000/svg"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>

      {/* Black space section */}
      <div className="black-space" id="black-space">
        <div className="home-background-collage" aria-hidden="true">
          {homepageCollageTiles.map((image, index) => (
            <img
              key={`${image}-${index}`}
              className="home-background-collage__tile"
              src={`${import.meta.env.BASE_URL}${image}`}
              alt=""
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>

        <div className="home-content-strip">
        <img
          className="home-strip-cliffs"
          src={`${import.meta.env.BASE_URL}images/assets/stipple_cliffs.png`}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />
        {/* What Page */}
        <div id="main-page-container">
          <h2 className="home-section-title" id="what-title">
            what is this place?
          </h2>
        </div>



        {/* Main page spin grid */}
        <section id="main-spin-section" aria-label="What is this place">
          <img
            className="home-crab-texture"
            src={`${import.meta.env.BASE_URL}images/assets/dither/crab_dither_trans.png`}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
          />
          <div id="main-page-spin-grid">
            <div className="intro-container">
              <div className="text home-intro-text">
                <p className="animate-lnos-text">
                  <span id="emphasis">hi -- </span>
                  on this site you will be able to view my personal projects, ranging from my{" "}
                  <span style={{ color: "#cea535" }}>data science projects</span>{" "}
                  to my <span style={{ color: "#d11313" }}>photography</span> to
                  my <span style={{ color: "#0279BB" }}>visual art</span>. someday, this site may even have my opinions, interactive games, or a 3d layout of my room. who knows.
                </p>
              </div>
            </div>

            <div id="tangyuan-wrapper" className="home-cat-collage">
              <img
                src={`${import.meta.env.BASE_URL}images/spiral.svg`}
                alt=""
                id="bgspinner"
                aria-hidden="true"
                loading="lazy"
                decoding="async"
              />
              <img
                src={garlicStill}
                alt="garlic"
                id="garlic"
                loading="lazy"
                decoding="async"
              />
              <img
                src={garlicScream}
                alt=""
                id="garlic-scream"
                aria-hidden="true"
                loading="eager"
                decoding="async"
              />
            </div>

            <div id="gifs2click">
              <a
                href="https://saladchalice.github.io/Alt-Around-the-World/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={`${import.meta.env.BASE_URL}images/assets/postit.png`}
                  alt="postit"
                  id="postit"
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <model-viewer
                src={`${import.meta.env.BASE_URL}images/assets/dile.glb`}
                alt="Interactive 3D model"
                camera-controls
                auto-rotate
                loading="lazy"
                shadow-intensity="1"
                camera-orbit="0deg 75deg 0.22m"
                min-camera-orbit="0deg 0deg 0.1m"
                id="dile"
              />
              <img
                src={`${import.meta.env.BASE_URL}images/assets/dithercat.gif`}
                alt="Animated cat illustration"
                id="dithercat"
                loading="lazy"
                decoding="async"
              />
              <img
                src={`${import.meta.env.BASE_URL}images/assets/chels.gif`}
                alt="Animated character illustration"
                id="chels"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </section>

        {/* Spinning Photos Section */}
        {/* Scrolling photo collage */}
        <section className="home-scroll-gallery" aria-label="Selected photographs">
          <img
            className="gallery-photo gallery-photo--one"
            src={`${import.meta.env.BASE_URL}images/art/bridge.jpg`}
            alt="A bridge in the landscape"
            loading="lazy"
            decoding="async"
          />
          <img
            className="gallery-photo gallery-photo--two"
            src={`${import.meta.env.BASE_URL}images/art/lake.jpg`}
            alt="A lake surrounded by mountains"
            loading="lazy"
            decoding="async"
          />
          <img
            className="gallery-photo gallery-photo--three"
            src={`${import.meta.env.BASE_URL}images/art/frozenlake.jpg`}
            alt="A frozen lake"
            loading="lazy"
            decoding="async"
          />
          <img
            className="gallery-photo gallery-photo--four"
            src={`${import.meta.env.BASE_URL}images/assets/dither/coaster2.png`}
            alt="Dithered coaster artwork"
            loading="lazy"
            decoding="async"
          />

          <aside
            className="home-scroll-gallery__side"
            aria-label="Additional photographs"
          >
            <img
              className="gallery-photo gallery-photo--side gallery-photo--side-one scroll-fade"
              src={`${import.meta.env.BASE_URL}images/art/portrait2.jpg`}
              alt="A portrait"
              loading="lazy"
              decoding="async"
            />
            <img
              className="gallery-photo gallery-photo--side gallery-photo--side-two scroll-fade"
              src={`${import.meta.env.BASE_URL}images/art/warmup.jpg`}
              alt="A sketch from a warm-up drawing"
              loading="lazy"
              decoding="async"
            />
            <img
              className="gallery-photo gallery-photo--side gallery-photo--side-three scroll-fade"
              src={`${import.meta.env.BASE_URL}images/art/Leo.jpg`}
              alt="A portrait study"
              loading="lazy"
              decoding="async"
            />
          </aside>
        </section>

        {/* About Section */}
        <div id="main-page-container">
          <h2 className="home-section-title" id="about-title">about me</h2>
        </div>

        <section id="photo">
          <div id="photo-wrapper">
            <img
              src={aboutPortrait}
              alt="Portrait of Eddie"
              id="me"
              loading="lazy"
              decoding="async"
            />
            <img
              src={`${import.meta.env.BASE_URL}images/assets/frame.png`}
              alt=""
              aria-hidden="true"
              id="photoframe"
              loading="lazy"
              decoding="async"
            />
          </div>

            <div id="intro-container">
              <section className="text">
                <p className="animate-about">
                  <span id="emphasis">hi, my name is eddie.</span> i'm an artist and software engineer
                  based out of san diego, california originally born in cleveland, ohio. i'm somewhat chinese and somewhat moreso pennsylvanian. 
                </p>
                <p className="animate-about-2">
                 i am currently interested in learning french/spanish, zinemaking, and taking pictures of my cat. you can reach me at any of the links below.
                </p>
              </section>

              <section id="socials">
                <a
                  href="https://www.linkedin.com/in/edward-lu-4833781b4/"
                  id="icon"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={`${import.meta.env.BASE_URL}images/linkedin-logo.png`}
                    alt="LinkedIn"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
                <a
                  href="https://github.com/saladchalice"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={`${import.meta.env.BASE_URL}images/git.png`}
                    alt="github"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
                <a
                  href="https://open.spotify.com/user/21f25hzcqr3p4lolhuwmpa6jy?si=50be7e3536f14f17"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={`${import.meta.env.BASE_URL}images/spotify.png`}
                    alt="spotify"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              </section>
            </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <p>© 2026 Edward Lu. All rights reserved.</p>
        </footer>
        </div>
      </div>
    </div>
  );
}

export default Home;
