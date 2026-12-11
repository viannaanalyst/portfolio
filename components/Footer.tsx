import { footer, footerLinks, profile } from "@/content/data";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="foot">
      <div>
        <Logo style={{ marginBottom: 18 }} />
        <div className="loc">
          {footer.tagline[0]}
          <br />
          {footer.tagline[1]}
        </div>
      </div>
      <nav className="col2" aria-label="Seções">
        {footerLinks.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="col2">
        <a href={profile.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={`mailto:${profile.email}`}>E-mail</a>
        {profile.resume && (
          <a href={profile.resume} target="_blank" rel="noopener noreferrer">
            Currículo (PDF)
          </a>
        )}
      </div>
      <div className="cp">
        <span>{footer.copyright}</span>
        <span>{footer.madeWith}</span>
      </div>
    </footer>
  );
}
