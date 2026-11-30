import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import ArtCard from "../components/ArtCard";
import PhotoViewer from "../components/PhotoViewer";
import "../css/PhotoPortfolio.css";

function getProjectTags(project) {
  return Array.isArray(project.tags)
    ? project.tags.filter((tag) => typeof tag === "string" && tag.trim())
    : [];
}

function GamingPortfolio() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState("");
  const [viewerOpen, setViewerOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}lib/videogamephotos.json`)
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch gaming photos");
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error("Photo data must be an array");
        }
        setProjects(data);
        setLoadError("");
      })
      .catch((error) => {
        console.error("Error loading photos:", error);
        setLoadError("Photos could not be loaded. Please try again later.");
      })
      .finally(() => setIsLoading(false));
  }, []);

  const tags = useMemo(
    () =>
      [...new Map(
        projects
          .flatMap(getProjectTags)
          .map((tag) => [tag.trim().toLowerCase(), tag.trim()]),
      ).values()].sort((a, b) => a.localeCompare(b)),
    [projects],
  );

  const filteredProjects = useMemo(
    () =>
      projects.filter(
        (project) =>
          !selectedTag ||
          getProjectTags(project).some(
            (tag) => tag.trim().toLowerCase() === selectedTag,
          ),
      ),
    [projects, selectedTag],
  );

  const handleOpen = (index) => {
    setCurrentIndex(index);
    setViewerOpen(true);
  };

  const clearFilters = () => setSelectedTag("");

  return (
    <div className="alt-page">
      <div className="background-container">
        <div id="gaming-gallery-container">
          <h2 className="page-heading">gaming photography</h2>
        </div>

        <div className="page-description">
        </div>

        <section className="photo-experience" aria-label="Gaming photo portfolio">
          <div className="photo-toolbar">
            <span className="photo-result-count" aria-live="polite">
              {isLoading
                ? "Loading photos…"
                : `${filteredProjects.length} ${
                    filteredProjects.length === 1 ? "photo" : "photos"
                  }`}
            </span>

            <button
              type="button"
              className={`photo-filter-toggle${filtersOpen ? " open" : ""}`}
              aria-expanded={filtersOpen}
              aria-controls="gaming-filter-panel"
              onClick={() => setFiltersOpen((open) => !open)}
            >
              Filters
              {selectedTag && <span className="photo-filter-count">1</span>}
            </button>
          </div>

          {filtersOpen && (
            <div className="photo-filter-panel" id="gaming-filter-panel">
              <div className="photo-filter-heading">
                <h3>Filter gaming photos</h3>
                <button
                  type="button"
                  className="photo-filter-close"
                  aria-label="Close filters"
                  onClick={() => setFiltersOpen(false)}
                >
                  <X size={17} aria-hidden="true" />
                </button>
              </div>

              <div className="photo-filter-fields gaming-filter-fields">
                <label className="photo-select-filter">
                  <span>Tag</span>
                  <select
                    value={selectedTag}
                    onChange={(event) => setSelectedTag(event.target.value)}
                  >
                    <option value="">All tags</option>
                    {tags.map((tag) => (
                      <option key={tag.toLowerCase()} value={tag.toLowerCase()}>
                        {tag}
                      </option>
                    ))}
                  </select>
                </label>

                {selectedTag && (
                  <button
                    type="button"
                    className="photo-clear-filters"
                    onClick={clearFilters}
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>
          )}

          {loadError ? (
            <p className="photo-load-error" role="alert">{loadError}</p>
          ) : isLoading ? null : filteredProjects.length === 0 ? (
            <p className="photo-empty-state">No gaming photos match this tag.</p>
          ) : (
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
          )}
        </section>

        {viewerOpen && (
          <PhotoViewer
            photos={filteredProjects}
            initialIndex={currentIndex}
            onClose={() => setViewerOpen(false)}
          />
        )}
      </div>
    </div>
  );
}

export default GamingPortfolio;
