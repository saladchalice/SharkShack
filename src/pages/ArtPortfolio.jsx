import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import ArtCard from "../components/ArtCard";
import PhotoViewer from "../components/PhotoViewer";
import "../css/ArtPortfolio.css";

function getArtworkYear(project) {
  const yearTag = (project.tags || []).find((tag) => /^\d{4}$/.test(tag));
  return yearTag ? Number(yearTag) : null;
}

function ArtPortfolio() {
  const [projects, setProjects] = useState([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState("all");
  const [yearRange, setYearRange] = useState(null);
  const [selectedTag, setSelectedTag] = useState("");
  const [viewerOpen, setViewerOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const years = useMemo(
    () =>
      [...new Set(projects.map(getArtworkYear).filter((year) => year !== null))]
        .sort((a, b) => a - b),
    [projects],
  );
  const minYear = years[0] ?? 0;
  const maxYear = years[years.length - 1] ?? 0;
  const activeYearRange = useMemo(
    () => yearRange ?? [minYear, maxYear],
    [maxYear, minYear, yearRange],
  );

  const tags = useMemo(
    () =>
      [...new Set(
        projects
          .flatMap((project) => project.tags || [])
          .filter(
            (tag) =>
              !/^\d{4}$/.test(tag) &&
              !["digital", "traditional"].includes(tag.toLowerCase()),
          ),
      )].sort((a, b) => a.localeCompare(b)),
    [projects],
  );

  const filteredProjects = useMemo(
    () =>
      projects.filter((project) => {
        const projectTags = (project.tags || []).map((tag) => tag.toLowerCase());
        const year = getArtworkYear(project);
        const matchesStyle =
          selectedStyle === "all" || projectTags.includes(selectedStyle);
        const matchesYear =
          year === null ||
          yearRange === null ||
          (year >= activeYearRange[0] && year <= activeYearRange[1]);
        const matchesTag =
          !selectedTag || projectTags.includes(selectedTag.toLowerCase());
        return matchesStyle && matchesYear && matchesTag;
      }),
    [activeYearRange, projects, selectedStyle, selectedTag, yearRange],
  );

  const yearRangeIsFiltered =
    yearRange !== null &&
    (yearRange[0] !== minYear || yearRange[1] !== maxYear);
  const activeFilterCount =
    Number(selectedStyle !== "all") +
    Number(yearRangeIsFiltered) +
    Number(Boolean(selectedTag));

  const handleOpen = (index) => {
    setCurrentIndex(index);
    setViewerOpen(true);
  };

  const handleClose = () => setViewerOpen(false);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}lib/art.json`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch art projects");
        return res.json();
      })
      .then((data) => {
        setProjects(data);
      })
      .catch((err) => console.error("Error loading art projects:", err));
  }, []);

  const handleYearStart = (event) => {
    const value = Number(event.target.value);
    setYearRange([Math.min(value, activeYearRange[1]), activeYearRange[1]]);
  };

  const handleYearEnd = (event) => {
    const value = Number(event.target.value);
    setYearRange([activeYearRange[0], Math.max(value, activeYearRange[0])]);
  };

  const clearFilters = () => {
    setSelectedStyle("all");
    setYearRange(null);
    setSelectedTag("");
  };

  return (
    <div className="alt-page">
      <div className="background-container">
        <div id="art-gallery-container">
          <h2 className="page-heading">my artwork</h2>
        </div>

        <div className="page-description">
          <p>
            check out more of my art on instagram{" "}
            <a
              href="https://www.instagram.com/shrkshkk/"
              target="_blank"
              rel="noopener noreferrer"
              id="link"
            >
              @shrkshkk
            </a>
            ! and pro-tip: try clicking the artwork to see more details!
          </p>
        </div>

        <section className="art-experience" aria-label="Artwork portfolio">
          <div className="art-toolbar">
            <span className="art-result-count" aria-live="polite">
              {filteredProjects.length}{" "}
              {filteredProjects.length === 1 ? "artwork" : "artworks"}
            </span>
            <button
              type="button"
              className={`art-filter-toggle${filtersOpen ? " open" : ""}`}
              aria-expanded={filtersOpen}
              aria-controls="art-filter-panel"
              onClick={() => setFiltersOpen((open) => !open)}
            >
              Filters
              {activeFilterCount > 0 && (
                <span className="art-filter-count">{activeFilterCount}</span>
              )}
            </button>
          </div>

          {filtersOpen && (
            <div className="art-filter-panel" id="art-filter-panel">
              <div className="art-filter-heading">
                <div>
                  <h3>Filter artwork</h3>
                </div>
                <button
                  type="button"
                  className="art-filter-close"
                  aria-label="Close filters"
                  onClick={() => setFiltersOpen(false)}
                >
                  <X size={17} aria-hidden="true" />
                </button>
              </div>

              <div className="art-filter-fields">
                <fieldset className="art-style-filter">
                  <legend>Style</legend>
                  <div className="art-style-options" role="group" aria-label="Artwork style">
                    {["all", "digital", "traditional"].map((style) => (
                      <button
                        key={style}
                        type="button"
                        className={selectedStyle === style ? "selected" : ""}
                        aria-pressed={selectedStyle === style}
                        onClick={() => setSelectedStyle(style)}
                      >
                        {style === "all" ? "All" : style}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="art-year-filter">
                  <legend>
                    <span>Year</span>
                    {years.length > 0 && (
                      <strong>
                        {activeYearRange[0]} – {activeYearRange[1]}
                      </strong>
                    )}
                  </legend>
                  {years.length > 0 ? (
                    <div
                      className="art-year-slider"
                      style={{
                        "--range-start":
                          `${((activeYearRange[0] - minYear) / (maxYear - minYear || 1)) * 100}%`,
                        "--range-end":
                          `${((activeYearRange[1] - minYear) / (maxYear - minYear || 1)) * 100}%`,
                      }}
                    >
                      <div className="art-year-track" aria-hidden="true" />
                      <input
                        type="range"
                        min={minYear}
                        max={maxYear}
                        step="1"
                        value={activeYearRange[0]}
                        aria-label="Earliest artwork year"
                        onChange={handleYearStart}
                      />
                      <input
                        type="range"
                        min={minYear}
                        max={maxYear}
                        step="1"
                        value={activeYearRange[1]}
                        aria-label="Latest artwork year"
                        onChange={handleYearEnd}
                      />
                      <div className="art-year-endpoints" aria-hidden="true">
                        <span>{minYear}</span>
                        <span>{maxYear}</span>
                      </div>
                    </div>
                  ) : (
                    <p className="art-filter-empty">No year tags are available.</p>
                  )}
                </fieldset>

                <label className="art-select-filter">
                  <span>Tag</span>
                  <select
                    value={selectedTag}
                    onChange={(event) => setSelectedTag(event.target.value)}
                  >
                    <option value="">All tags</option>
                    {tags.map((tag) => (
                      <option key={tag} value={tag}>
                        {tag}
                      </option>
                    ))}
                  </select>
                </label>

                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    className="art-clear-filters"
                    onClick={clearFilters}
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>
          )}

          {filteredProjects.length > 0 ? (
            <div className="art-gallery">
              {filteredProjects.map((project, index) => (
                <ArtCard
                  key={project.id || project.src || index}
                  project={project}
                  index={index}
                  onClick={handleOpen}
                />
              ))}
            </div>
          ) : (
            <p className="art-empty-state">No artwork matches these filters.</p>
          )}
        </section>

        {viewerOpen && (
          <PhotoViewer
            photos={filteredProjects}
            initialIndex={currentIndex}
            onClose={handleClose}
          />
        )}
      </div>
    </div>
  );
}

export default ArtPortfolio;
