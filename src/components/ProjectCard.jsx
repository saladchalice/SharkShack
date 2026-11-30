import { useState } from "react";

export default function ProjectCard({ project, index }) {
  const [visible, setVisible] = useState(!project.image);

  return (
    <article className={`article-fade ${visible ? "visible" : "hidden"}`}>
      <h2>{project.title || "Untitled Project"}</h2>
      <a
        href={project.link || "#"}
        target="_blank"
        rel="noopener noreferrer"
        className="project-link"
      >
        <img
          src={project.image}
          alt={project.title}
          className="article-image"
          loading={index < 2 ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={index === 0 ? "high" : "auto"}
          onLoad={() => setVisible(true)}
          onError={() => setVisible(true)}
        />
        <div className="project-description">
          <p>{project.description || "No description available."}</p>
          <div className="tags-container">
            {(project.tags || []).map((tag, i) => (
              <span key={i} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </a>
    </article>
  );
}
