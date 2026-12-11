import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ProjectLinks from "@/components/ProjectLinks";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
};

function ProjectCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <article id={project.id} className="project-card">
      <h3>{project.title}</h3>
      <div className="project-meta">
        <span>{project.role}</span>
      </div>
      <p>{project.summary}</p>
      <ul>
        {project.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <div className="stack-pills">
        {project.stack.map((s) => (
          <span key={s} className="stack-pill">
            {s}
          </span>
        ))}
      </div>
      <ProjectLinks links={project.links} url={project.url} />
    </article>
  );
}

export default function ProjectsPage() {
  const research = projects.filter((p) => p.category === "research");
  const industry = projects.filter((p) => p.category === "industry");

  return (
    <PageShell>
      <h1 className="page-title">Projects</h1>
      <p className="page-lede">
        Research-oriented academic projects and selected industry contributions,
        including full products with websites and apps.
      </p>

      <SectionHeading id="research-oriented">
        Research-Oriented &amp; Academic Projects
      </SectionHeading>
      <div className="project-list">
        {research.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <SectionHeading id="industry">Selected Industry Projects</SectionHeading>
      <div className="project-list">
        {industry.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </PageShell>
  );
}
