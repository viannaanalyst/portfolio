import { profile } from "@/content/data";

/** Marca "G" (a mesma do favicon em app/icon.svg). */
export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="62" height="62" rx="15" fill="#0a0a0a" stroke="#2a2a2a" strokeWidth="2" />
      <g fill="#fafafa" transform="translate(15.21 48.27) scale(0.04582 -0.04582)">
        <path d="M370 -16Q267 -16 194.0 31.0Q121 78 81.5 161.5Q42 245 42 354Q42 461 82.0 545.0Q122 629 197.5 677.5Q273 726 379 726Q471 726 534.5 695.5Q598 665 636.0 609.0Q674 553 689 477L532 470Q521 529 485.5 563.5Q450 598 380 598Q319 598 278.5 566.0Q238 534 218.5 479.0Q199 424 199 354Q199 283 218.5 228.5Q238 174 278.5 143.0Q319 112 383 112Q430 112 464.5 131.0Q499 150 518.5 183.0Q538 216 542 258H380V369H691V0H597L589 152L607 144Q597 97 563.0 61.0Q529 25 479.5 4.5Q430 -16 370 -16Z" />
      </g>
    </svg>
  );
}

export function Logo({ href, className = "logo", style }: { href?: string; className?: string; style?: React.CSSProperties }) {
  const inner = (
    <>
      <LogoMark />
      {profile.firstName} <span>{profile.lastName}</span>
    </>
  );
  return href ? (
    <a className={className} href={href} style={style} aria-label={`${profile.name}, início`}>
      {inner}
    </a>
  ) : (
    <div className={className} style={style}>
      {inner}
    </div>
  );
}
