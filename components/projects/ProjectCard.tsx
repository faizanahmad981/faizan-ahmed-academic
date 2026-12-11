import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import ExternalLink from "@/components/ui/ExternalLink";
import type { Project } from "@/lib/types";

type Props = {
  project: Project;
  showHighlights?: boolean | "preview";
  delay?: number;
};

function resolveLinks(project: Project) {
  if (project.links.length > 0) return project.links;
  if (project.url) return [{ label: "Open", href: project.url }];
  return [];
}

export default function ProjectCard({
  project,
  showHighlights = true,
  delay = 0,
}: Props) {
  const links = resolveLinks(project);
  const highlights =
    showHighlights === "preview"
      ? project.highlights.slice(0, 3)
      : showHighlights
        ? project.highlights
        : [];

  return (
    <Reveal as="article" id={project.id} className="card project-card" delay={delay}>
      <header className="project-card__header">
        {project.logo ? (
          <div className="project-card__logo">
            <Image
              src={project.logo}
              alt={`${project.title} logo`}
              width={72}
              height={72}
              className="project-card__logo-img"
            />
          </div>
        ) : null}

        <div className="project-card__heading">
          <h3 className="card__title">{project.title}</h3>
          <p className="card__meta">
            <span>{project.role}</span>
            <span aria-hidden="true"> · </span>
            <span>
              {project.category === "research"
                ? "Research-oriented"
                : "Industry"}
            </span>
          </p>
        </div>
      </header>

      <p className="card__summary">{project.summary}</p>

      {highlights.length > 0 ? (
        <ul className="card__list">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}

      <ul className="pill-list" aria-label="Technologies">
        {project.stack.map((tech) => (
          <li key={tech} className="pill">
            {tech}
          </li>
        ))}
      </ul>

      {links.length > 0 ? (
        <div className="link-row">
          {links.map((link) => (
            <ExternalLink key={link.href} href={link.href} className="chip-link">
              {link.label}
            </ExternalLink>
          ))}
        </div>
      ) : null}
    </Reveal>
  );
}
