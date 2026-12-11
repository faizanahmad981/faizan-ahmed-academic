import Image from "next/image";
import ButtonLink from "@/components/ui/ButtonLink";
import ExternalLink from "@/components/ui/ExternalLink";
import { profile } from "@/lib/data";

export default function ProfileHero() {
  return (
    <section className="hero" aria-label="Profile">
      <div className="hero__media">
        <Image
          src={profile.photo}
          alt={`${profile.name} portrait`}
          width={480}
          height={480}
          className="hero__photo"
          priority
          sizes="(max-width: 640px) 180px, (max-width: 900px) 200px, 220px"
        />
      </div>

      <div className="hero__content">
        <p className="hero__kicker">Academic profile · Master&apos;s &amp; PhD</p>
        <h1 className="hero__name">{profile.name}</h1>
        <p className="hero__role">
          {profile.title} · {profile.subtitle}
        </p>
        <p className="hero__tagline">{profile.tagline}</p>

        <div className="hero__actions">
          <ButtonLink href={profile.cvPath} variant="primary" external>
            Download CV
          </ButtonLink>
          <ButtonLink href={profile.links.email} variant="secondary" external>
            Email
          </ButtonLink>
          <ButtonLink href="/research" variant="secondary">
            Research
          </ButtonLink>
        </div>

        <p className="hero__meta">
          <span>{profile.location}</span>
          <ExternalLink href={profile.links.github}>GitHub</ExternalLink>
          <ExternalLink href={profile.links.linkedin}>LinkedIn</ExternalLink>
        </p>
      </div>
    </section>
  );
}
