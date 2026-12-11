import type { Metadata } from "next";
import PageHero from "@/components/content/PageHero";
import SectionHeading from "@/components/content/SectionHeading";
import PageShell from "@/components/layout/PageShell";
import Reveal from "@/components/ui/Reveal";
import {
  activities,
  bio,
  education,
  languages,
  profile,
  skillSections,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Profile"
        title="About"
        lede={`Background, education, skills, and languages for ${profile.name}. A concise academic overview for Master's and PhD applications.`}
        meta={["Software Engineering", "AI systems", "2027 applications"]}
      />

      <SectionHeading id="biography" eyebrow="Story">
        Biography
      </SectionHeading>
      <Reveal>
        <div className="prose-panel">
          {bio.long.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Reveal>

      <SectionHeading id="education" eyebrow="Training">
        Education
      </SectionHeading>
      <div className="record-list">
        {education.map((item, index) => (
          <Reveal
            key={item.degree}
            as="article"
            className="card"
            delay={index * 60}
          >
            <h3 className="card__title">{item.degree}</h3>
            <p className="card__meta">
              {item.institution} · {item.location} · {item.period}
            </p>
            <p className="card__summary">{item.note}</p>
          </Reveal>
        ))}
      </div>

      <SectionHeading id="skills" eyebrow="Toolkit">
        Technical Skills
      </SectionHeading>
      <div className="skills-grid">
        {skillSections.map((section, index) => (
          <Reveal
            key={section.title}
            className="skills-block"
            delay={index * 70}
          >
            <h3>{section.title}</h3>
            <ul>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <SectionHeading id="activities" eyebrow="Campus">
        Academic Activities
      </SectionHeading>
      <Reveal>
        <ul className="chip-list">
          {activities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Reveal>

      <SectionHeading id="languages" eyebrow="Communication">
        Languages
      </SectionHeading>
      <Reveal>
        <ul className="chip-list">
          {languages.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Reveal>

      <SectionHeading id="contact" eyebrow="Reach out">
        Contact
      </SectionHeading>
      <Reveal>
        <div className="contact-card">
          <div className="contact-card__row">
            <span className="contact-card__label">Email</span>
            <a className="contact-card__value" href={profile.links.email}>
              {profile.email}
            </a>
          </div>
          <div className="contact-card__row">
            <span className="contact-card__label">Location</span>
            <span className="contact-card__value">{profile.location}</span>
          </div>
          <div className="contact-card__row">
            <span className="contact-card__label">Phone</span>
            <a
              className="contact-card__value"
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
            >
              {profile.phone}
            </a>
          </div>
        </div>
      </Reveal>
    </PageShell>
  );
}
