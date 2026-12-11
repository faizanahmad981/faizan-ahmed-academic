import Image from "next/image";
import Link from "next/link";
import { profile } from "@/lib/data";

type Props = {
  showTagline?: boolean;
};

export default function ProfileHero({ showTagline = true }: Props) {
  return (
    <section className="profile-hero" aria-label="Profile">
      <Image
        src="/profile.jpg"
        alt={`${profile.name} portrait`}
        width={440}
        height={440}
        className="profile-photo"
        priority
      />
      <div>
        <p className="hero-kicker">Academic profile · Master&apos;s &amp; PhD</p>
        <h1 className="hero-name">{profile.name}</h1>
        <p className="hero-role">
          {profile.title} · {profile.subtitle}
        </p>
        {showTagline ? <p className="hero-tagline">{profile.tagline}</p> : null}
        <div className="hero-actions">
          <a
            href={profile.cvPath}
            className="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download CV
          </a>
          <a href={profile.links.email} className="btn btn-secondary">
            Email
          </a>
          <Link href="/research" className="btn btn-secondary">
            Research
          </Link>
        </div>
        <div className="hero-meta">
          <span>{profile.location}</span>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
