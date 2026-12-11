import type { Metadata } from "next";
import PageHero from "@/components/content/PageHero";
import SectionHeading from "@/components/content/SectionHeading";
import PageShell from "@/components/layout/PageShell";
import ProjectCard from "@/components/projects/ProjectCard";
import { getProjectsByCategory } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  const research = getProjectsByCategory("research");
  const industry = getProjectsByCategory("industry");

  return (
    <PageShell>
      <PageHero
        eyebrow="Portfolio"
        title="Projects"
        lede="Research-oriented work plus industry websites and applications. Featured highlights appear on Home; complete details are here."
        meta={[
          `${research.length} research-oriented`,
          `${industry.length} industry`,
          "Selected case studies",
        ]}
      />

      <SectionHeading id="research-oriented" eyebrow="Academic">
        Research-Oriented &amp; Academic Projects
      </SectionHeading>
      <div className="project-list">
        {research.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            delay={index * 70}
          />
        ))}
      </div>

      <SectionHeading id="industry" eyebrow="Industry">
        Selected Industry Projects
      </SectionHeading>
      <div className="project-list">
        {industry.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            delay={index * 70}
          />
        ))}
      </div>
    </PageShell>
  );
}
