import Container from "@/components/ui/Container";
import ExternalLink from "@/components/ui/ExternalLink";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container className="site-footer__grid">
        <div>
          <h2 className="site-footer__heading">{profile.name}</h2>
          <p>
            {profile.title}
            <br />
            {profile.subtitle}
          </p>
        </div>

        <div>
          <h2 className="site-footer__heading">Contact</h2>
          <p>
            <a href={profile.links.email}>{profile.email}</a>
            <br />
            <ExternalLink href={profile.links.github}>GitHub</ExternalLink>
            {" · "}
            <ExternalLink href={profile.links.linkedin}>LinkedIn</ExternalLink>
          </p>
        </div>

        <div>
          <h2 className="site-footer__heading">Based in</h2>
          <p>
            {profile.location}
            <br />
            <a href={`tel:${profile.phone.replace(/\s+/g, "")}`}>
              {profile.phone}
            </a>
          </p>
        </div>
      </Container>

      <Container>
        <p className="site-footer__copy">
          © 2026 {profile.name}. Academic profile for graduate applications.
        </p>
      </Container>
    </footer>
  );
}
