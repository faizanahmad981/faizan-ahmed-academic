import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import SectionHeading from "@/components/SectionHeading";
import { profile, researchInterests } from "@/lib/data";

export const metadata: Metadata = {
  title: "Research",
};

export default function ResearchPage() {
  return (
    <PageShell>
      <h1 className="page-title">Research</h1>
      <p className="page-lede">
        I am preparing graduate applications for 2027 entry, with interests at
        the intersection of reliable AI systems, healthcare informatics, and
        intelligent software engineering. My goal is to move from production
        prototypes toward rigorous, publishable research.
      </p>

      <div className="note-callout">
        <span className="note-callout-title">Seeking</span>
        Master&apos;s programs with a strong research pathway and direct PhD
        tracks, depending on the university. Advisors working on LLM reliability,
        medical AI, multimodal evaluation, or human-AI collaboration are of
        particular interest.{" "}
        <a href={profile.cvPath} target="_blank" rel="noopener noreferrer">
          CV (PDF)
        </a>
        {" · "}
        <a href={profile.links.email}>Email</a>
      </div>

      <SectionHeading id="interests">Research Interests</SectionHeading>
      <div className="record-list-stack">
        {researchInterests.map((item) => (
          <article key={item.id} id={item.id} className="record-card">
            <h3>{item.title}</h3>
            <p>{item.question}</p>
          </article>
        ))}
      </div>

      <SectionHeading id="approach">Research Approach</SectionHeading>
      <p>
        Independent product work (especially DocShape and MediMind AI) has
        surfaced concrete open problems: hallucination and reliability in
        clinical assistive tools, structured documentation workflows, and
        evaluation of multimodal outputs under safety constraints. I want to
        study these problems with systematic experiments, clear baselines, and
        prototypes that can be scrutinized by the research community.
      </p>
      <p>
        Related project write-ups are on the{" "}
        <Link href="/projects">Projects</Link> page.
      </p>
    </PageShell>
  );
}
