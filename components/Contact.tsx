import { contact, profile } from "@/content/data";

export function Contact() {
  return (
    <section className="cta" id="contato">
      <div className="cta-box rv">
        <div className="k">{contact.kicker}</div>
        <h2>
          {contact.title.before}
          <span>{contact.title.muted}</span>
        </h2>
        <p>{contact.text}</p>
        <div className="row">
          <a className="btn p" href={`mailto:${profile.email}`}>
            Mandar e-mail
          </a>
          <a className="btn s" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="btn s" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <span className="mail">{profile.email}</span>
        </div>
      </div>
    </section>
  );
}
