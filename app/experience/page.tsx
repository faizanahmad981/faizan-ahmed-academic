import type { Metadata } from "next";
import PageHero from "@/components/content/PageHero";
import SectionHeading from "@/components/content/SectionHeading";
import PageShell from "@/components/layout/PageShell";
import Reveal from "@/components/ui/Reveal";
import { experience } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experience",
};

export default function ExperiencePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Career"
        title="Professional Experience"
        lede="Industry roles that inform research interests in AI systems, reliable software, and real-world deployment."
        meta={["AI & LLM automation", "Full-stack delivery", "Agile teams"]}
      />

      <SectionHeading id="positions" eyebrow="Timeline">
        Positions
      </SectionHeading>
      <div className="experience-list">
        {experience.map((job, index) => (
          <Reveal
            key={job.company}
            as="article"
            className="experience-item"
            delay={index * 80}
          >
            <h3>{job.company}</h3>
            <p className="experience-item__role">{job.role}</p>
            <p className="experience-item__period">
              {job.location} · {job.period}
            </p>
            <ul>
              {job.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </PageShell>
  );
}
