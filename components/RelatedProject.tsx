import IntentLink from "@/components/IntentLink";
import { PROJECTS } from "@/lib/constants";

export default function RelatedProject({
  projectId,
}: {
  projectId: string;
}) {
  const project = PROJECTS.find((entry) => entry.id === projectId);
  if (!project) return null;

  return (
    <nav
      aria-label="Related project"
      className="related-project"
    >
      <span>Project</span>
      <IntentLink
        href={`/projects#${project.name.toLowerCase()}`}
        className="portfolio-action"
      >
        {project.name} <span className="action-mark" aria-hidden="true">[→]</span>
      </IntentLink>
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="portfolio-action"
      >
        GitHub <span className="action-mark" aria-hidden="true">[↗]</span>
      </a>
    </nav>
  );
}
