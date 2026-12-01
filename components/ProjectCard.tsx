import Link from "next/link";
import type { ProjectName } from "@/lib/constants";

interface ProjectCardProps {
  name: ProjectName;
  tags: readonly string[];
  description: string;
  link: string;
  writing: readonly { title: string; url: string }[];
}

export default function ProjectCard({ name, tags, description, link, writing }: ProjectCardProps) {
  return (
    <article id={name.toLowerCase()} className="project-row">
      <h3>{name}</h3>
      <p className="project-description">{description}</p>
      <p className="project-tags">{tags.join(" · ")}</p>
      <ul className="project-links" aria-label={`Links for ${name}`}>
        <li>
          <a className="portfolio-action" href={link} target="_blank" rel="noopener noreferrer" aria-label={`Code for ${name}`}>
            <span>Code</span>
            <span className="action-mark" aria-hidden="true">[↗]</span>
          </a>
        </li>
        {writing.map((entry) => (
          <li key={entry.url}>
            <Link className="portfolio-action" href={entry.url} prefetch={false}>
              <span>{entry.title}</span>
              <span className="action-mark" aria-hidden="true">[→]</span>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
