import Image from "next/image";
import { about, profile } from "@/content/data";

export function About() {
  return (
    <section className="about" id="sobre">
      <div className="rv">
        <div className="k">{about.kicker}</div>
        <h2>
          {about.title.before}
          <span>{about.title.muted}</span>
          {about.title.after}
        </h2>
        {about.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <figure className="photo rv">
        <Image src={profile.photo} alt={`Retrato de ${profile.name}`} width={900} height={1350} sizes="(max-width: 900px) 92vw, 460px" />
        <figcaption>{profile.photoCaption}</figcaption>
      </figure>
    </section>
  );
}
