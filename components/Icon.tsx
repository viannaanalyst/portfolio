import { ICONS } from "@/lib/icons";

/** Ícone de marca inline (paths em lib/icons.ts). */
export function BrandIcon({ name, className, fill }: { name: string; className?: string; fill?: string }) {
  const i = ICONS[name];
  if (!i) return null;
  return (
    <svg
      viewBox={i.vb}
      className={className}
      fill={fill}
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: i.body }}
    />
  );
}

/** Seta "↗" dos botões externos. */
export function ArrowUpRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

/** "Feito": atividades da experiência e etapas da demo de robô. */
export function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}
