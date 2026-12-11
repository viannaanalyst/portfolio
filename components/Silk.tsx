"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}";
const FS = `precision highp float;uniform vec2 r;uniform float t;uniform vec2 m;
float H(vec2 p){float a=sin(p.x*1.35+1.4*sin(p.y*.9+t*.11)+.8*sin(p.x*.55-p.y*.7+t*.07));
a+=.45*sin(p.x*.6+p.y*2.1-1.2*sin(p.x*.8-t*.09)+t*.05);return a;}
void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=(gl_FragCoord.xy-.5*r)/r.y*2.4;p=mat2(.82,-.57,.57,.82)*p;p+=(m-.5)*.25;
float e=.01;float h=H(p);vec3 n=normalize(vec3(H(p+vec2(e,0))-h,H(p+vec2(0,e))-h,e*2.2));
vec3 L=normalize(vec3(-.5,.6,.65));float d=max(dot(n,L),0.);float s=pow(max(dot(reflect(-L,n),vec3(0,0,1)),0.),18.);
float v=.018+.15*pow(d,2.5)+.16*s;v*=smoothstep(1.25,.15,length(uv-vec2(.35,.75)));v+=.006;
gl_FragColor=vec4(vec3(v)*vec3(.98,.99,1.02),1.);}`;

/** Fundo "seda" em WebGL que segue o mouse de leve. */
export function Silk() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const fallback = () => {
      c.style.background = "radial-gradient(ellipse 70% 60% at 30% 25%,#1c1c1c,#060606 60%,#000 85%)";
    };
    const g = c.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    if (!g) {
      fallback();
      return;
    }
    // Sem GPU (renderização por software: SwiftShader/llvmpipe) o shader trava
    // a CPU; nesse caso fica o degradê parado.
    const dbg = g.getExtension("WEBGL_debug_renderer_info");
    const renderer = dbg ? String(g.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : "";
    if (/swiftshader|llvmpipe|software|basic render/i.test(renderer)) {
      fallback();
      return;
    }
    const sh = (type: number, src: string) => {
      const o = g.createShader(type)!;
      g.shaderSource(o, src);
      g.compileShader(o);
      return o;
    };
    const pr = g.createProgram()!;
    g.attachShader(pr, sh(g.VERTEX_SHADER, VS));
    g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS));
    g.linkProgram(pr);
    g.useProgram(pr);
    const b = g.createBuffer();
    g.bindBuffer(g.ARRAY_BUFFER, b);
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
    const l = g.getAttribLocation(pr, "p");
    g.enableVertexAttribArray(l);
    g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
    const ur = g.getUniformLocation(pr, "r"),
      ut = g.getUniformLocation(pr, "t"),
      um = g.getUniformLocation(pr, "m");

    const red = prefersReducedMotion();
    let mx = 0.5,
      my = 0.5,
      sx = 0.5,
      sy = 0.5,
      raf = 0;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth;
      my = 1 - e.clientY / window.innerHeight;
    };
    const resize = () => {
      // A seda é um desfoque suave: renderizar em ~40% da tela e o CSS estica.
      // Corta ~85% do trabalho da GPU sem diferença visível.
      const d = 0.4;
      c.width = Math.max(1, Math.round(window.innerWidth * d));
      c.height = Math.max(1, Math.round(window.innerHeight * d));
      g.viewport(0, 0, c.width, c.height);
      if (red) draw();
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("resize", resize);

    const t0 = performance.now();
    const draw = () => {
      sx += (mx - sx) * 0.02;
      sy += (my - sy) * 0.02;
      g.uniform2f(ur, c.width, c.height);
      g.uniform1f(ut, red ? 10 : 10 + (performance.now() - t0) / 1000);
      g.uniform2f(um, sx, sy);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    };
    // ~30 fps bastam para um movimento lento: metade do trabalho da GPU.
    let last = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 33) return;
      last = now;
      draw();
    };
    // Contexto perdido (comum no celular após ir para o fundo): cai no degradê.
    const onLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
      fallback();
    };
    c.addEventListener("webglcontextlost", onLost);
    resize();
    draw(); // 1º quadro parado já no carregamento
    // Só começa a animar depois que a página carregou (não disputa com o 1º paint).
    let startT = 0;
    let alive = true;
    const start = () => {
      if (alive && !red) raf = requestAnimationFrame(frame);
    };
    const onLoad = () => {
      if (alive) startT = window.setTimeout(start, 600);
    };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    return () => {
      alive = false;
      window.removeEventListener("load", onLoad);
      clearTimeout(startT);
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
      c.removeEventListener("webglcontextlost", onLost);
      g.deleteBuffer(b);
      g.deleteProgram(pr);
    };
  }, []);

  return <canvas id="silk" ref={ref} aria-hidden="true" />;
}
