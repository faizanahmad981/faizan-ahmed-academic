import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <h2>Faizan Ahmed</h2>
          <p>
            {profile.title}
            <br />
            {profile.subtitle}
          </p>
        </div>
        <div>
          <h2>Contact</h2>
          <p>
            <a href={profile.links.email}>{profile.email}</a>
            <br />
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            {" · "}
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </p>
        </div>
        <div>
          <h2>Based in</h2>
          <p>
            {profile.location}
            <br />
            {profile.phone}
          </p>
        </div>
      </div>
      <p className="footer-copy">
        © 2026 {profile.name} · Academic profile for graduate applications
      </p>
    </footer>
  );
}
