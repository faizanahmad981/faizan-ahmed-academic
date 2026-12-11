import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import SectionHeading from "@/components/SectionHeading";
import {
  activities,
  bio,
  education,
  languages,
  profile,
  skills,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <PageShell>
      <h1 className="page-title">About</h1>
      <p className="page-lede">
        Background, education, skills, and languages for {profile.name}.
      </p>

      <SectionHeading id="biography">Biography</SectionHeading>
      {bio.long.map((p) => (
        <p key={p.slice(0, 40)}>{p}</p>
      ))}

      <SectionHeading id="education">Education</SectionHeading>
      <div className="record-list-stack">
        {education.map((item) => (
          <article key={item.degree} className="record-card">
            <h3>{item.degree}</h3>
            <div className="record-meta">
              <span>{item.institution}</span>
              <span>·</span>
              <span>{item.location}</span>
              <span>·</span>
              <span>{item.period}</span>
            </div>
            <p>{item.note}</p>
          </article>
        ))}
      </div>

      <SectionHeading id="skills">Technical &amp; Research-Oriented Skills</SectionHeading>
      <div className="skills-grid">
        <div className="skills-block">
          <h3>AI prototyping &amp; automation</h3>
          <ul>
            {skills.ai.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div className="skills-block">
          <h3>Programming &amp; web/mobile</h3>
          <ul>
            {skills.programming.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div className="skills-block">
          <h3>Backend &amp; tools</h3>
          <ul>
            {skills.backend.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>

      <SectionHeading id="activities">Academic Activities</SectionHeading>
      <ul>
        {activities.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>

      <SectionHeading id="languages">Languages</SectionHeading>
      <ul>
        {languages.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>

      <SectionHeading id="contact">Contact</SectionHeading>
      <p>
        Email:{" "}
        <a href={profile.links.email}>{profile.email}</a>
        <br />
        Location: {profile.location}
        <br />
        Phone: {profile.phone}
      </p>
    </PageShell>
  );
}
