import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const posts = import.meta.glob(
  "../docs/blog/posts/*.md",
  { eager: true, query: "?raw", import: "default" }
);

function parseFrontmatter(content) {
  const match = content.match(/^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/);
  if (!match) return { body: content };

  const frontmatter = {};
  match[1]
    .split("\n")
    .forEach((line) => {
      const [key, ...rest] = line.split(":");
      if (key) frontmatter[key.trim()] = rest.join(":").trim();
    });

  return {
    ...frontmatter,
    body: content.slice(match[0].length).trim(),
  };
}

const postList = Object.entries(posts)
  .map(([path, content]) => {
    const slug = path.split("/").pop().replace(".md", "");
    const meta = parseFrontmatter(content);

    return {
      slug,
      title: meta.title || slug,
      description: meta.description || "",
      date: meta.date || "",
      body: meta.body,
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date));

function formatPostDate(date) {
  const parsedDate = new Date(`${date}T00:00:00`);
  if (!date || Number.isNaN(parsedDate.getTime())) return date || "Undated";

  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(parsedDate);
}

export default function Blog() {
  return (
    <div className="alt-page">
      <div className="background-container">
        <div id="blog-container">
          <h2 className="page-heading2">my blog</h2>
        </div>

        <section
          id="blog-post-list"
          className="blog-container"
          aria-label="Blog posts"
        >
          <div className="blog-list">
            {postList.length > 0 ? (
              postList.map((post) => (
                <details key={post.slug} className="blog-card">
                  <summary className="blog-card-summary">
                    <time className="blog-card-date" dateTime={post.date || undefined}>
                      {formatPostDate(post.date)}
                    </time>
                    <span className="blog-card-main">
                      <span className="blog-card-title">{post.title}</span>
                      {post.description && (
                        <span className="blog-card-description">{post.description}</span>
                      )}
                    </span>
                    <span className="blog-card-indicator" aria-hidden="true" />
                  </summary>
                  <div className="blog-card-content">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {post.body}
                    </ReactMarkdown>
                  </div>
                </details>
              ))
            ) : (
              <p className="blog-empty-state">No blog posts yet.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}