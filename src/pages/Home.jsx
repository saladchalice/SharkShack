import { Link } from "react-router-dom";
import { useEffect } from "react";
import garlicStill from "../../images/assets/garlic/still.png";
import garlicScream from "../../images/assets/garlic/scream.png";
import aboutPortrait from "../../images/assets/me.jpg";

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

  // ========================== Animation for Text =================================
  useEffect(() => {
    const hiddenElements = document.querySelectorAll(
      ".animate-lnos-text, .animate-lnos-text-2, .animate-lnos-text-3, .animate-about, .animate-about-2"
    );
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
    });

    hiddenElements.forEach((el) => observer.observe(el));

    return () => {
      hiddenElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="main-page">
      {/* Background container */}
      <div className="background-container" id="main">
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
        {/* cliffs */}
        <img
          src={`${import.meta.env.BASE_URL}images/assets/stipple_cliffs.png`}
          alt="cliffs"
          id="cliffs"
          loading="lazy"
          decoding="async"
        />

        {/* What Page */}
        <div id="main-page-container">
          <div id="what-heading-background"></div>
          <img
            src={`${import.meta.env.BASE_URL}images/whatisthisplace.png`}
            id="what-handwritten"
            alt="what is this place"
            loading="lazy"
            decoding="async"
          />
        </div>



        {/* Main page spin grid */}
        <section id="main-spin-section" aria-label="What is this place">
          <div id="main-page-spin-grid">
            <div className="intro-container">
              <div className="text home-intro-text">
                <p className="animate-lnos-text">
                  <span id="emphasis">hi -- </span>
                  on this site you will be able to view my personal projects, ranging from my{" "}
                  <span style={{ color: "#cea535" }}>data science projects</span>{" "}
                  to my <span style={{ color: "#d11313" }}>photography</span> to
                  my <span style={{ color: "#0279BB" }}>art</span>! the site is a work in progress, so make sure to check in every once in a while to see the latest updates!
                </p>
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
                    camera-orbit="0deg 75deg 2m"
                    id='dile'
                  />
                  <img src={`${import.meta.env.BASE_URL}images/assets/dithercat.gif`}
                    alt="Animated cat illustration"
                    id="dithercat"
                    loading="lazy"
                    decoding="async"
                  />
                  <img src={`${import.meta.env.BASE_URL}images/assets/chels.gif`}
                    alt="Animated character illustration"
                    id="chels"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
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
          </div>
        </section>

        {/* About Section */}
        <div id="main-page-container">
          <div id="about-heading-background"></div>
          <img
            src={`${import.meta.env.BASE_URL}images/aboutme.png`}
            id="about-handwritten"
            alt="about me"
            loading="lazy"
            decoding="async"
          />
        </div>

        <section>
          <section id="photo">
            <div id="intro-container">
              <section className="text">
                <p className="animate-about">
                  <span id="emphasis">hi, i'm eddie!</span> i'm a data scientist
                  and artist based out of san diego, california.
                </p>
                <p className="animate-about-2">
                  i have experience building automated data pipelines and
                  analyzing complex datasets. when i'm not working with data, i
                  enjoy painting portraits, urban sketching, and exploring new
                  languages and cultures. feel free to reach out at any of my
                  socials linked below!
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

            <div id="photo-wrapper">
              <img
                src={aboutPortrait}
                alt="me"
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
          </section>
        </section>

        {/* Footer */}
        <footer className="footer">
          <p>© 2025 Edward Lu. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}

export default Home;
