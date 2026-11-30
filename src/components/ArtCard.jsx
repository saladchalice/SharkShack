import { useState } from "react";

export default function ArtCard({ project, index, onClick }) {
  const [visible, setVisible] = useState(false);

  return (
    <div
      className={`art-card ${visible ? "visible" : ""}`}
      onClick={() => onClick(index)}
      style={{ cursor: "pointer" }}
    >
      <img
        src={project.src}
        alt={project.name}
        loading={index < 4 ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={index === 0 ? "high" : "auto"}
        onLoad={() => setVisible(true)}
        onError={() => setVisible(true)}
        style={{ width: "100%", height: "auto", objectFit: "cover" }}
      />
    </div>
  );
}
