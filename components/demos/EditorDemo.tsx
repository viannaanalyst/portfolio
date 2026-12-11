"use client";

import { editorFiles } from "@/content/data";
import { BrandIcon } from "../Icon";
import { useDemo } from "./useDemo";

type Tok = { c: string; t: string };

const tokenize = (line: string): Tok[] => {
  if (line.startsWith("[c]")) return [{ c: "tc", t: line.slice(3) }];
  const out: Tok[] = [];
  const re = /\[(k|s|c|f|n)\]([\s\S]*?)\[\/\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push({ c: "", t: line.slice(last, m.index) });
    out.push({ c: "t" + m[1], t: m[2] });
    last = re.lastIndex;
  }
  if (last < line.length) out.push({ c: "", t: line.slice(last) });
  return out;
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const FILES = editorFiles.map((f) => {
  const lines = f.code.map(tokenize);
  const total = lines.reduce((a, l) => a + l.reduce((b, t) => b + t.t.length, 0) + 1, 0);
  return { ...f, lines, total };
});

/** HTML das primeiras `upto` letras do arquivo, com realce. */
const render = (lines: Tok[][], upto: number) => {
  let n = 0,
    html = "";
  for (const line of lines) {
    for (const t of line) {
      if (n >= upto) break;
      const part = t.t.slice(0, upto - n);
      n += part.length;
      html += t.c ? `<span class="${t.c}">${esc(part)}</span>` : esc(part);
    }
    if (n >= upto) break;
    html += "\n";
    n++;
  }
  return html;
};

export function EditorDemo() {
  const ref = useDemo<HTMLDivElement>(async (el, s, reduced) => {
    const pre = el.querySelector("pre")!;
    const tabs = [...el.querySelectorAll<HTMLElement>(".tab")];
    const path = el.querySelector<HTMLElement>("[data-path]")!;
    let i = 0;
    for (;;) {
      const f = FILES[i];
      tabs.forEach((t, j) => t.classList.toggle("on", j === i));
      path.textContent = "automacoes/" + f.name;
      if (reduced) {
        pre.innerHTML = render(f.lines, f.total);
        return;
      }
      for (let c = 0; c <= f.total; c += 2) {
        pre.innerHTML = render(f.lines, c) + '<span class="cur"></span>';
        await s.wait(16);
      }
      await s.wait(2600);
      i = (i + 1) % FILES.length;
    }
  });

  return (
    <div className="scr" ref={ref} aria-hidden="true">
      <div className="scr-h">
        <span className="tile">
          <BrandIcon name="python" fill="#0a0a0a" />
        </span>
        <span className="mono" data-path="" style={{ fontSize: "12.5px" }}>
          automacoes/{editorFiles[0].name}
        </span>
      </div>
      <div className="tabs">
        {editorFiles.map((f, i) => (
          <span key={f.name} className={`tab${i ? "" : " on"}`}>
            <b>{f.tag}</b>
            {f.name}
          </span>
        ))}
      </div>
      <div className="code">
        <div className="ln">{Array.from({ length: 14 }, (_, i) => i + 1).join("\n")}</div>
        <pre />
      </div>
    </div>
  );
}
