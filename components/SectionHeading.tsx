type Title = { before: string; muted: string };

/** Cabeçalho padrão das seções: rótulo, título com parte apagada e texto. */
export function SectionHeading({
  kicker,
  title,
  text,
  reveal = true,
}: {
  kicker: string;
  title: Title;
  text: string;
  reveal?: boolean;
}) {
  return (
    <div className={reveal ? "sec-h rv" : "sec-h"}>
      <div className="k">{kicker}</div>
      <h2>
        {title.before}
        <span>{title.muted}</span>
      </h2>
      <p>{text}</p>
    </div>
  );
}
