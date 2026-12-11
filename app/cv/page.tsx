import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
};

export default function CvPage() {
  return (
    <PageShell>
      <h1 className="page-title">Curriculum Vitae</h1>
      <p className="page-lede">
        Academic CV for Master&apos;s / direct PhD applications (2027 entry).
        Same document as linked from the navigation.
      </p>

      <div className="cv-actions">
        <a
          href={profile.cvPath}
          className="btn-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open PDF
        </a>
        <a href={profile.cvPath} className="btn-secondary" download>
          Download PDF
        </a>
        <a href={profile.links.email} className="btn-secondary">
          Email me
        </a>
      </div>

      <div className="cv-iframe-wrap">
        <iframe
          src={`${profile.cvPath}#view=FitH`}
          title={`${profile.name} Curriculum Vitae`}
        />
      </div>
    </PageShell>
  );
}
