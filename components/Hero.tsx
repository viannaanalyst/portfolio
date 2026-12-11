import { profile } from "@/content/data";
import { Nav } from "./Nav";
import { PipelineCard } from "./PipelineCard";
import { Typewriter } from "./Typewriter";

const delay = (s: number) => ({ animationDelay: `${s}s` });

export function Hero() {
  return (
    <section className="hero" id="top">
      <Nav />
      <div className="wrap">
        <div>
          <div className="eyebrow in" style={delay(0.1)}>
            <span className="pulse" aria-hidden="true" />
            <Typewriter words={profile.roles} />
          </div>
          <h1 className="in" style={delay(0.18)}>
            {profile.firstName} <span>{profile.lastName}</span>
          </h1>
          <p className="lead in" style={delay(0.28)}>
            {profile.lead.before}
            <em>{profile.lead.em}</em>
          </p>
          <p className="sub in" style={delay(0.38)}>
            {profile.sub}
          </p>
          <div className="ctas in" style={delay(0.48)}>
            <a className="btn p" href="#projetos">
              Ver projetos{" "}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a className="btn s" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            {profile.resume && (
              <a className="btn s" href={profile.resume} target="_blank" rel="noopener noreferrer">
                Currículo
              </a>
            )}
          </div>
          <div className="meta in" style={delay(0.58)}>
            {profile.meta.map((m) => (
              <span key={m.label}>
                <b>{m.label}</b> {m.value}
              </span>
            ))}
          </div>
        </div>
        <div className="in" style={delay(0.4)}>
          <PipelineCard />
        </div>
      </div>
    </section>
  );
}
