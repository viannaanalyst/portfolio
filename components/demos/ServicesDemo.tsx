"use client";

import { integrations } from "@/content/data";
import { iconSvg } from "@/lib/icons";
import { useDemo } from "./useDemo";

const rowHtml = (s: (typeof integrations)[number]) =>
  `<div class="svc"><span class="tile">${iconSvg(s[0])}</span><div><div class="nm">${s[1]}</div><div class="sb">${s[2]}</div></div><span class="pill" data-ms="${s[3]}"><i></i></span></div>`;

/**
 * Esteira contínua de integrações: as linhas sobem e "conectam" ao passar
 * do meio. As linhas são montadas fora do React porque a esteira move os
 * nós (a primeira vai para o fim a cada volta).
 */
export function ServicesDemo() {
  const ref = useDemo<HTMLDivElement>((el, s, reduced) => {
    const clip = el.querySelector<HTMLElement>(".svclip")!;
    const svl = el.querySelector<HTMLElement>(".svl")!;
    const rows = () => [...svl.children] as HTMLElement[];

    const reset = (r: HTMLElement) => {
      r.classList.remove("on");
      delete r.dataset.c;
      const p = r.querySelector<HTMLElement>(".pill")!;
      p.className = "pill";
      p.innerHTML = "<i></i>";
    };
    const connect = (r: HTMLElement) => {
      if (r.dataset.c) return;
      r.dataset.c = "1";
      const p = r.querySelector<HTMLElement>(".pill")!;
      p.innerHTML = '<span class="spn"></span>';
      const done = () => {
        r.classList.add("on");
        p.className = "pill ok";
        p.innerHTML = `<i></i>${p.dataset.ms}ms`;
      };
      if (reduced) done();
      else s.later(done, 380);
    };

    if (reduced) {
      rows().forEach(connect);
      return;
    }

    let off = 0;
    const tick = async () => {
      for (;;) {
        await s.frame();
        off += 0.75;
        const first = svl.firstElementChild as HTMLElement;
        const h = first.offsetHeight;
        if (off >= h) {
          off -= h;
          reset(first);
          svl.appendChild(first);
        }
        svl.style.transform = `translateY(${-off}px)`;
        const box = clip.getBoundingClientRect();
        const limit = box.top + box.height * 0.62;
        rows().forEach((r) => {
          if (r.getBoundingClientRect().top < limit) connect(r);
        });
      }
    };
    void tick();
  });

  return (
    <div className="scr" ref={ref} aria-hidden="true">
      <div className="scr-h">
        Serviços conectados
        <span className="sp mono live">
          <i />
          {integrations.length} integrações
        </span>
      </div>
      <div className="svclip">
        <div className="svl" dangerouslySetInnerHTML={{ __html: integrations.map(rowHtml).join("") }} />
      </div>
    </div>
  );
}
