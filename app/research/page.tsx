import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/content/PageHero";
import ResearchInterestCard from "@/components/content/ResearchInterestCard";
import SectionHeading from "@/components/content/SectionHeading";
import PageShell from "@/components/layout/PageShell";
import ButtonLink from "@/components/ui/ButtonLink";
import Callout from "@/components/ui/Callout";
import Reveal from "@/components/ui/Reveal";
import { profile, researchInterests } from "@/lib/data";

export const metadata: Metadata = {
  title: "Research",
};

export default function ResearchPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Inquiry"
        title="Research"
        lede="Interests at the intersection of reliable AI systems, healthcare informatics, and intelligent software engineering. The aim is to move from production prototypes toward rigorous, publishable research."
        meta={[
          "Reliable LLM systems",
          "Healthcare AI",
          "Human-centered evaluation",
        ]}
      />

      <Reveal>
        <Callout title="Seeking collaborators">
          <p>
            Master&apos;s programs with a strong research pathway and direct PhD
            tracks, depending on the university. Advisors working on LLM
            reliability, medical AI, multimodal evaluation, or human-AI
            collaboration are of particular interest.
          </p>
          <div className="callout__actions">
            <ButtonLink href={profile.cvPath} variant="primary" external>
              Open CV (PDF)
            </ButtonLink>
            <ButtonLink href={profile.links.email} variant="secondary" external>
              Email me
            </ButtonLink>
          </div>
        </Callout>
      </Reveal>

      <SectionHeading id="interests" eyebrow="Focus">
        Research Interests
      </SectionHeading>
      <div className="research-list">
        {researchInterests.map((item, index) => (
          <ResearchInterestCard key={item.id} item={item} index={index} />
        ))}
      </div>

      <SectionHeading id="approach" eyebrow="Method">
        Research Approach
      </SectionHeading>
      <Reveal>
        <div className="prose-panel">
          <p>
            Independent product work (especially DocShape and MediMind AI) has
            surfaced concrete open problems: hallucination and reliability in
            clinical assistive tools, structured documentation workflows, and
            evaluation of multimodal outputs under safety constraints. These
            problems can be studied with systematic experiments, clear baselines,
            and prototypes that can be scrutinized by the research community.
          </p>
          <p>
            Related project write-ups are on the{" "}
            <Link href="/projects">Projects</Link> page.
          </p>
        </div>
      </Reveal>
    </PageShell>
  );
}
