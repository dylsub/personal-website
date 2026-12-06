import { BlurImage } from "@/components/blur-image";
import type { FeaturedProject as Project } from "@/content/featured-projects";

/** One project, shown large: the story on the left, a screenshot on the right. */
export function FeaturedProject({ project }: { project: Project }) {
  const id = `featured-${project.title.toLowerCase().replace(/\W+/g, "-")}`;
  const { image } = project;

  return (
    <article className="featured" aria-labelledby={id}>
      <div className="featured-text">
        <h3 id={id} className="featured-title">
          {project.title}
        </h3>
        <p className="featured-meta">{project.date.slice(0, 4)}</p>
        <p className="featured-description">{project.description}</p>
        {project.tools && (
          <ul className="recent-tools" aria-label="Built with">
            {project.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        )}
        <p className="featured-links">
          {project.links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={i === 0 ? "featured-cta" : undefined}
            >
              {link.label}
            </a>
          ))}
        </p>
      </div>
      <a
        href={image.href}
        target="_blank"
        rel="noopener noreferrer"
        className="featured-shot"
        data-portrait={image.portrait || undefined}
        tabIndex={-1}
      >
        <BlurImage
          src={image.src}
          alt={image.alt}
          sizes="(min-width: 56rem) 40vw, 100vw"
        />
      </a>
    </article>
  );
}
