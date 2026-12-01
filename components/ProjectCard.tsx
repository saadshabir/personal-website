import type { ProjectName } from "@/lib/constants";

interface ProjectCardProps {
  name: ProjectName;
  tags: readonly string[];
  description: string;
  link: string;
}

export default function ProjectCard({ name, tags, description, link }: ProjectCardProps) {
  return (
    <article id={name.toLowerCase()} className="project-row">
      <h3>
        <a className="portfolio-action project-link" href={link} target="_blank" rel="noopener noreferrer">
          <span>{name}</span>
          <span className="action-mark" aria-hidden="true">[↗]</span>
        </a>
      </h3>
      <p className="project-description">{description}</p>
      <p className="project-tags">{tags.join(" · ")}</p>
    </article>
  );
}
