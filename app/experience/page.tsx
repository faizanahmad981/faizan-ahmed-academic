import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experience",
};

export default function ExperiencePage() {
  return (
    <PageShell>
      <h1 className="page-title">Professional Experience</h1>
      <p className="page-lede">
        Industry roles that inform my research interests in AI systems and
        reliable software.
      </p>

      <SectionHeading id="positions">Positions</SectionHeading>
      {experience.map((job) => (
        <article key={job.company} className="experience-item">
          <h3>{job.company}</h3>
          <p className="experience-role">{job.role}</p>
          <p className="experience-period">
            {job.location} · {job.period}
          </p>
          <ul>
            {job.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </article>
      ))}
    </PageShell>
  );
}
