import { useEffect, useMemo, useState } from "react";
import L from "leaflet";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import { getPhotoLocation } from "../utils/photoLocations";
import "leaflet/dist/leaflet.css";

function escapeHtmlAttribute(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function MapBounds({ positions }) {
  const map = useMap();

  useEffect(() => {
    map.invalidateSize();
    if (positions.length === 1) {
      map.setView(positions[0], 6);
    } else if (positions.length > 1) {
      map.fitBounds(positions, { padding: [40, 40], maxZoom: 7 });
    }
  }, [map, positions]);

  return null;
}

function PhotoMarkers({ locations, onPhotoClick }) {
  const map = useMap();
  const [zoom, setZoom] = useState(map.getZoom());
  useMapEvents({
    zoomend: () => setZoom(map.getZoom()),
  });

  const clusters = useMemo(() => {
    const groups = [];
    locations.forEach((location) => {
      const point = map.project(location.position, zoom);
      const group = groups.find((candidate) =>
        candidate.points.some((otherPoint) => otherPoint.distanceTo(point) < 52),
      );
      if (group) {
        group.locations.push(location);
        group.points.push(point);
      } else {
        groups.push({ locations: [location], points: [point] });
      }
    });

    return groups.map(({ locations: nearbyLocations }) => {
      const photos = nearbyLocations.flatMap((location) =>
        location.photos.map((item) => ({
          ...item,
          locationLabel: location.label,
        })),
      );
      const position = nearbyLocations.reduce(
        ([lat, lng], location) => [
          lat + location.position[0] / nearbyLocations.length,
          lng + location.position[1] / nearbyLocations.length,
        ],
        [0, 0],
      );
      return { locations: nearbyLocations, photos, position };
    });
  }, [locations, map, zoom]);

  return clusters.map((cluster) => {
    const placeNames = cluster.locations.map(({ label }) => label);
    const previewImages = cluster.photos
      .slice(0, 3)
      .map(({ photo }) => {
        const src = escapeHtmlAttribute(
          `${import.meta.env.BASE_URL}${photo.src}`,
        );
        return `<img class="photo-map-stack-image" src="${src}" alt="" loading="lazy" decoding="async" />`;
      })
      .join("");
    const icon = L.divIcon({
      className: "photo-map-marker-shell",
      html: `<span class="photo-map-stack${cluster.photos.length === 1 ? " photo-map-stack-single" : ""}" aria-hidden="true">${previewImages}</span>`,
      iconSize: [62, 54],
      iconAnchor: [31, 27],
    });

    return (
      <Marker
        key={placeNames.join("|")}
        position={cluster.position}
        icon={icon}
        title={`Photos near ${placeNames.join(", ")}`}
        alt="Photo previews at approximate locations"
      >
        <Popup className="photo-map-popup">
          <div className="photo-map-popup-heading">
            <strong>
              {placeNames.length === 1 ? placeNames[0] : "Nearby locations"}
            </strong>
            <span>Approximate</span>
          </div>
          <div className="photo-map-popup-photos">
            {cluster.photos.map(({ photo, index, locationLabel }) => (
              <button
                type="button"
                className="photo-map-popup-photo"
                key={photo.src}
                aria-label={`Open ${photo.name} in the photo viewer`}
                onClick={(event) => {
                  event.stopPropagation();
                  onPhotoClick(index);
                }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}${photo.src}`}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span>
                  {placeNames.length > 1 && `${locationLabel} · `}
                  {photo.name}
                </span>
              </button>
            ))}
          </div>
        </Popup>
      </Marker>
    );
  });
}

function PhotoMap({ photos, onPhotoClick }) {
  const groupedLocations = useMemo(() => {
    const groups = new Map();
    photos.forEach((photo, index) => {
      const location = getPhotoLocation(photo);
      if (!location) return;

      const group = groups.get(location.label) ?? {
        ...location,
        photos: [],
      };
      group.photos.push({ photo, index });
      groups.set(location.label, group);
    });
    return [...groups.values()];
  }, [photos]);

  const positions = useMemo(
    () => groupedLocations.map(({ position }) => position),
    [groupedLocations],
  );

  return (
    <div className="photo-map">
      <MapContainer
        center={[34, -35]}
        zoom={2}
        scrollWheelZoom
        className="photo-map-canvas"
      >
        <MapBounds positions={positions} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <PhotoMarkers
          locations={groupedLocations}
          onPhotoClick={onPhotoClick}
        />
      </MapContainer>
    </div>
  );
}

export default PhotoMap;
