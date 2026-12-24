// Confere o site montado como em produção: npm run verificar
// Faz o build, sobe o `next start` e abre a página em três larguras. Falha com erro de JavaScript, imagem quebrada,
// link interno sem destino, seção que não aparece ao rolar, rolagem lateral ou menu do celular que não abre.
// Precisa do Google Chrome instalado. Prints em .next/verificar/.
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { createServer } from "node:net";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const NEXT = join(RAIZ, "node_modules/next/dist/bin/next");
const SAIDA = join(RAIZ, ".next/verificar");
const LARGURAS = { computador: [1440, 900], tablet: [820, 1180], celular: [390, 844] };

execFileSync(process.execPath, [NEXT, "build"], { cwd: RAIZ, stdio: "inherit" });
mkdirSync(SAIDA, { recursive: true });

const porta = await new Promise((ok, falha) => {
  const s = createServer().once("error", falha);
  s.listen(0, "127.0.0.1", () => {
    const { port } = s.address();
    s.close(() => ok(port));
  });
});
const BASE = `http://127.0.0.1:${porta}`;
const site = spawn(process.execPath, [NEXT, "start", "-H", "127.0.0.1", "-p", String(porta)], { cwd: RAIZ, stdio: "ignore" });
process.on("exit", () => site.kill());
for (const sinal of ["SIGINT", "SIGTERM"]) process.on(sinal, () => process.exit(130));

const falhas = [];
const conferir = (ok, texto) => {
  console.log(`${ok ? "ok    " : "FALHOU"} ${texto}`);
  if (!ok) falhas.push(texto);
};

const limite = Date.now() + 30_000;
while (!(await fetch(BASE).then((r) => r.ok, () => false))) {
  if (site.exitCode !== null || Date.now() > limite) throw new Error("o site não subiu");
  await new Promise((r) => setTimeout(r, 200));
}

const navegador = await chromium.launch({ channel: "chrome" });
try {
  await Promise.all(Object.entries(LARGURAS).map(async ([nome, [width, height]]) => {
    const p = await navegador.newPage({ viewport: { width, height }, locale: "pt-BR" });
    const erros = [];
    p.on("pageerror", (e) => erros.push(e.message));
    p.on("console", (m) => m.type() === "error" && erros.push(m.text()));
    p.on("response", (r) => r.url().startsWith(BASE) && r.status() >= 400 && erros.push(`HTTP ${r.status()} em ${new URL(r.url()).pathname}`));
    await p.goto(BASE, { waitUntil: "load" });
    await p.waitForFunction(() => !document.body.classList.contains("intro"), null, { timeout: 20_000 }).catch(() => conferir(false, `${nome}: a abertura não terminou`));
    await p.waitForTimeout(1_500);
    await p.screenshot({ path: join(SAIDA, `${nome}-topo.png`) });

    if (width <= 720) {
      await p.getByRole("button", { name: "Abrir menu" }).click();
      conferir(await p.locator("#menu-mobile").isVisible(), `${nome}: o menu abre`);
      await p.keyboard.press("Escape");
      conferir(await p.locator("#menu-mobile").isHidden(), `${nome}: Esc fecha o menu`);
    }

    // Rola como uma pessoa: as seções só aparecem quando entram na tela.
    const alturaDaPagina = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < alturaDaPagina; y += Math.round(height / 3)) {
      await p.evaluate((topo) => window.scrollTo({ top: topo, behavior: "instant" }), y);
      await p.waitForTimeout(80);
    }
    // Máquina lenta pode pular uma seção na rolagem: só é defeito se ela não aparecer nem parada no meio da tela.
    for (const secao of await p.locator(".rv:not(.on)").elementHandles()) {
      await secao.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
      await p.waitForFunction((e) => e.classList.contains("on"), secao, { timeout: 5_000 }).catch(() => {});
    }
    await p.waitForTimeout(800);
    const r = await p.evaluate(() => ({
      escondidas: [...document.querySelectorAll(".rv:not(.on)")].map((e) => e.closest("section")?.id || e.className),
      imagens: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
      semDestino: [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href")).filter((h) => h.length > 1 && !document.getElementById(h.slice(1))),
      sobra: document.documentElement.scrollWidth - window.innerWidth,
      titulos: document.querySelectorAll("h1").length,
      arquivos: [...document.querySelectorAll('a[href^="/"], meta[property="og:image"]')].map((e) => e.getAttribute("href") ?? e.getAttribute("content")),
    }));
    await p.screenshot({ path: join(SAIDA, `${nome}-inteira.png`), fullPage: true });
    conferir(r.escondidas.length === 0, `${nome}: todas as seções aparecem ao rolar ${r.escondidas.join(", ")}`);
    conferir(r.imagens.length === 0, `${nome}: imagens carregam ${r.imagens.join(", ")}`);
    conferir(r.semDestino.length === 0, `${nome}: links internos têm destino ${r.semDestino.join(", ")}`);
    conferir(r.sobra <= 1, `${nome}: sem rolagem lateral (${r.sobra}px)`);
    conferir(r.titulos === 1, `${nome}: um título principal (${r.titulos})`);
    for (const a of nome === "computador" ? new Set(r.arquivos) : []) {
      const caminho = new URL(a, BASE).pathname;
      conferir(existsSync(join(RAIZ, "public", decodeURIComponent(caminho))) || (await fetch(BASE + caminho)).ok, `arquivo ${caminho} existe`);
    }
    conferir(erros.length === 0, `${nome}: sem erro de JavaScript ${[...new Set(erros)].slice(0, 3).join(" ; ").slice(0, 400)}`);
    await p.close();
  }));
} finally {
  await navegador.close();
  site.kill();
}
console.log(`\n${falhas.length ? `FALHOU: ${falhas.length} conferência(s)` : "PASSOU"}. Prints: ${SAIDA}`);
process.exit(falhas.length ? 1 : 0);
