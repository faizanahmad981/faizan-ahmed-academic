import BioSwitcher from "@/components/home/BioSwitcher";
import InterestGrid from "@/components/content/InterestGrid";
import SectionHeading from "@/components/content/SectionHeading";
import UpdatesList from "@/components/content/UpdatesList";
import PageShell from "@/components/layout/PageShell";
import ProjectCard from "@/components/projects/ProjectCard";
import Callout from "@/components/ui/Callout";
import Reveal from "@/components/ui/Reveal";
import {
  getFeaturedProjects,
  news,
  researchInterests,
} from "@/lib/data";

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <PageShell showHero>
      <SectionHeading id="biography" eyebrow="Introduction">
        Biography
      </SectionHeading>
      <Reveal>
        <BioSwitcher />
      </Reveal>

      <Reveal delay={80}>
        <Callout title="Applications">
          Preparing <strong>Master&apos;s and direct PhD applications for 2027
          entry</strong>. Open to advisors and labs working on AI reliability,
          healthcare AI, and real-world deployment through systematic
          experimentation and empirical evaluation.
        </Callout>
      </Reveal>

      <SectionHeading id="research-focus" eyebrow="Focus">
        Research interests
      </SectionHeading>
      <InterestGrid items={researchInterests} />

      <SectionHeading id="selected-projects" eyebrow="Work">
        Selected projects
      </SectionHeading>
      <Reveal>
        <p className="page-lede">
          Academic and industry projects that shape the graduate application.
        </p>
      </Reveal>
      <div className="project-list">
        {featured.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            delay={index * 70}
            showHighlights={project.category === "industry" ? "preview" : false}
          />
        ))}
      </div>

      <SectionHeading id="updates" eyebrow="Timeline">
        Recent updates
      </SectionHeading>
      <UpdatesList items={news} />
    </PageShell>
  );
}
