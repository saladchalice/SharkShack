import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { Camera, Grid2X2, Map as MapIcon, SlidersHorizontal, X } from "lucide-react";
import ArtCard from "../components/ArtCard";
import PhotoViewer from "../components/PhotoViewer";
import {
  getPhotoCamera,
  getPhotoLocation,
  getPhotoYear,
} from "../utils/photoLocations";
import "../css/PhotoPortfolio.css";

const PhotoMap = lazy(() => import("../components/PhotoMap"));

function PhotoPortfolio() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [view, setView] = useState("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [yearRange, setYearRange] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedCamera, setSelectedCamera] = useState("");
  const [viewerOpen, setViewerOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}lib/photos.json`)
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch photo projects");
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error("Photo data must be an array");
        setProjects(data);
        setLoadError("");
      })
      .catch((error) => {
        console.error("Error loading photo projects:", error);
        setLoadError("Photos could not be loaded. Please try again later.");
      })
      .finally(() => setIsLoading(false));
  }, []);

  const years = useMemo(
    () =>
      [...new Set(projects.map(getPhotoYear).filter((year) => year !== null))]
        .sort((a, b) => a - b),
    [projects],
  );
  const minYear = years[0] ?? 0;
  const maxYear = years[years.length - 1] ?? 0;
  const activeYearRange = useMemo(
    () => yearRange ?? [minYear, maxYear],
    [maxYear, minYear, yearRange],
  );

  const locations = useMemo(
    () =>
      [...new Set(
        projects
          .map(getPhotoLocation)
          .filter(Boolean)
          .map((location) => location.label),
      )].sort((a, b) => a.localeCompare(b)),
    [projects],
  );
  const cameras = useMemo(
    () =>
      [...new Set(projects.map(getPhotoCamera).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b)),
    [projects],
  );

  const filteredProjects = useMemo(
    () =>
      projects.filter((project) => {
        const year = getPhotoYear(project);
        const location = getPhotoLocation(project);
        const camera = getPhotoCamera(project);
        const matchesYear =
          year === null ||
          yearRange === null ||
          (year >= activeYearRange[0] && year <= activeYearRange[1]);
        const matchesLocation =
          !selectedLocation || location?.label === selectedLocation;
        const matchesCamera = !selectedCamera || camera === selectedCamera;
        return matchesYear && matchesLocation && matchesCamera;
      }),
    [activeYearRange, projects, selectedCamera, selectedLocation, yearRange],
  );

  const yearRangeIsFiltered =
    yearRange !== null &&
    (yearRange[0] !== minYear || yearRange[1] !== maxYear);
  const activeFilterCount =
    Number(yearRangeIsFiltered) +
    Number(Boolean(selectedLocation)) +
    Number(Boolean(selectedCamera));

  const handleOpen = (index) => {
    setCurrentIndex(index);
    setViewerOpen(true);
  };

  const handleYearStart = (event) => {
    const value = Number(event.target.value);
    setYearRange([Math.min(value, activeYearRange[1]), activeYearRange[1]]);
  };

  const handleYearEnd = (event) => {
    const value = Number(event.target.value);
    setYearRange([activeYearRange[0], Math.max(value, activeYearRange[0])]);
  };

  const clearFilters = () => {
    setYearRange(null);
    setSelectedLocation("");
    setSelectedCamera("");
  };

  return (
    <div className="alt-page">
      <div className="background-container">
        <div id="photo-gallery-container">
          <h2 className="page-heading">my photography</h2>
        </div>

        <div className="page-description">
          <p>
            check out more of my photos on instagram{" "}
            <a
              href="https://www.instagram.com/shrkshkk/"
              target="_blank"
              rel="noopener noreferrer"
              id="link"
            >
              @shrkshkk
            </a>
            ! and pro-tip: try clicking the photos to view them larger!
          </p>
        </div>

        <section className="photo-experience" aria-label="Photo portfolio">
          <div className="photo-toolbar">
            <div className="photo-view-switch" role="group" aria-label="Photo view">
              <button
                type="button"
                className={view === "grid" ? "selected" : ""}
                aria-pressed={view === "grid"}
                onClick={() => setView("grid")}
              >
                <Grid2X2 size={16} aria-hidden="true" />
                Grid
              </button>
              <button
                type="button"
                className={view === "map" ? "selected" : ""}
                aria-pressed={view === "map"}
                onClick={() => setView("map")}
              >
                <MapIcon size={16} aria-hidden="true" />
                Map
              </button>
            </div>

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
              aria-controls="photo-filter-panel"
              onClick={() => setFiltersOpen((open) => !open)}
            >
              <SlidersHorizontal size={16} aria-hidden="true" />
              Filters
              {activeFilterCount > 0 && (
                <span className="photo-filter-count">{activeFilterCount}</span>
              )}
            </button>
          </div>

          {filtersOpen && (
            <div className="photo-filter-panel" id="photo-filter-panel">
              <div className="photo-filter-heading">
                <div>
                  <h3>Refine photos</h3>
                  <p>Filter by year, place, or camera.</p>
                </div>
                <button
                  type="button"
                  className="photo-filter-close"
                  aria-label="Close filters"
                  onClick={() => setFiltersOpen(false)}
                >
                  <X size={17} aria-hidden="true" />
                </button>
              </div>

              <div className="photo-filter-fields">
                <fieldset className="photo-year-filter">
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
                      className="photo-year-slider"
                      style={{
                        "--range-start":
                          `${((activeYearRange[0] - minYear) / (maxYear - minYear || 1)) * 100}%`,
                        "--range-end":
                          `${((activeYearRange[1] - minYear) / (maxYear - minYear || 1)) * 100}%`,
                      }}
                    >
                      <div className="photo-year-track" aria-hidden="true" />
                      <input
                        type="range"
                        min={minYear}
                        max={maxYear}
                        step="1"
                        value={activeYearRange[0]}
                        aria-label="Earliest photo year"
                        onChange={handleYearStart}
                      />
                      <input
                        type="range"
                        min={minYear}
                        max={maxYear}
                        step="1"
                        value={activeYearRange[1]}
                        aria-label="Latest photo year"
                        onChange={handleYearEnd}
                      />
                      <div className="photo-year-endpoints" aria-hidden="true">
                        <span>{minYear}</span>
                        <span>{maxYear}</span>
                      </div>
                    </div>
                  ) : (
                    <p className="photo-filter-empty">No year tags are available.</p>
                  )}
                </fieldset>

                <label className="photo-select-filter">
                  <span>Place</span>
                  <select
                    value={selectedLocation}
                    onChange={(event) => setSelectedLocation(event.target.value)}
                  >
                    <option value="">All places</option>
                    {locations.map((location) => (
                      <option key={location} value={location}>
                        {location}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="photo-select-filter">
                  <span>
                    <Camera size={14} aria-hidden="true" />
                    Camera
                  </span>
                  <select
                    value={selectedCamera}
                    onChange={(event) => setSelectedCamera(event.target.value)}
                  >
                    <option value="">All cameras</option>
                    {cameras.map((camera) => (
                      <option key={camera} value={camera}>
                        {camera}
                      </option>
                    ))}
                  </select>
                </label>

                {activeFilterCount > 0 && (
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
            <p className="photo-empty-state">No photos match these filters.</p>
          ) : view === "map" ? (
            <>
              <p className="photo-map-note">
                Map pins show approximate locations inferred from photo tags and titles, not exact capture coordinates.
              </p>
              <Suspense fallback={<p className="photo-map-loading">Loading map…</p>}>
                <PhotoMap photos={filteredProjects} onPhotoClick={handleOpen} />
              </Suspense>
            </>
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

export default PhotoPortfolio;
