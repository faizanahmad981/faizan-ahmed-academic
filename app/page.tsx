import Link from "next/link";
import BioSwitcher from "@/components/BioSwitcher";
import PageShell from "@/components/PageShell";
import ProjectLinks from "@/components/ProjectLinks";
import SectionHeading from "@/components/SectionHeading";
import { news, projects, researchInterests } from "@/lib/data";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);

  return (
    <PageShell showHero>
      <SectionHeading id="biography" eyebrow="Introduction">
        Biography
      </SectionHeading>
      <BioSwitcher />

      <div className="note-callout">
        <span className="note-callout-title">Applications</span>
        Preparing <strong>Master&apos;s and direct PhD applications for 2027
        entry</strong>. Open to advisors and labs working on AI reliability,
        healthcare AI, and real-world deployment through systematic
        experimentation and empirical evaluation.
      </div>

      <SectionHeading id="research-focus" eyebrow="Focus">
        Research interests
      </SectionHeading>
      <div className="home-focus-grid">
        {researchInterests.map((item) => (
          <Link
            key={item.id}
            href={`/research#${item.id}`}
            className="home-focus-card"
          >
            <span className="home-focus-icon">Theme</span>
            <span className="home-focus-title">{item.title}</span>
            <span className="home-focus-question">{item.question}</span>
          </Link>
        ))}
      </div>

      <SectionHeading id="selected-projects" eyebrow="Work">
        Selected projects
      </SectionHeading>
      <p className="page-lede">
        Academic and industry projects that shape my graduate application. Full
        list on the <Link href="/projects">projects page</Link>.
      </p>
      <div className="project-list">
        {featured.map((project) => (
          <article key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <div className="project-meta">
              <span>{project.role}</span>
              <span>·</span>
              <span>
                {project.category === "research"
                  ? "Research-oriented"
                  : "Industry"}
              </span>
            </div>
            <p>{project.summary}</p>
            {project.category === "industry" ? (
              <ul>
                {project.highlights.slice(0, 3).map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            ) : null}
            <div className="stack-pills">
              {project.stack.map((s) => (
                <span key={s} className="stack-pill">
                  {s}
                </span>
              ))}
            </div>
            <ProjectLinks
              links={project.links}
              url={project.url}
              fallbackLabel="Open"
            />
          </article>
        ))}
      </div>

      <SectionHeading id="updates" eyebrow="Timeline">
        Recent updates
      </SectionHeading>
      <div className="updates-rail">
        {news.map((item) => (
          <div
            key={`${item.date}-${item.text.slice(0, 28)}`}
            className="update-item"
          >
            <span className="update-date">{item.date}</span>
            <p className="update-text">{item.text}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
