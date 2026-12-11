import type { Metadata } from "next";
import PageHero from "@/components/content/PageHero";
import PageShell from "@/components/layout/PageShell";
import ButtonLink from "@/components/ui/ButtonLink";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
};

export default function CvPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Documents"
        title="Curriculum Vitae"
        lede="Academic CV for Master's / direct PhD applications (2027 entry). Download the PDF or preview it below."
        meta={["PDF", "2027 entry", "Academic CV"]}
      />

      <div className="cv-actions">
        <ButtonLink href={profile.cvPath} variant="primary" external>
          Open PDF
        </ButtonLink>
        <ButtonLink href={profile.cvPath} variant="secondary" external>
          Download PDF
        </ButtonLink>
        <ButtonLink href={profile.links.email} variant="secondary" external>
          Email
        </ButtonLink>
      </div>

      <div className="cv-frame">
        <iframe
          src={`${profile.cvPath}#view=FitH`}
          title={`${profile.name} Curriculum Vitae`}
          loading="lazy"
        />
      </div>
    </PageShell>
  );
}
