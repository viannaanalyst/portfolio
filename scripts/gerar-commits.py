#!/usr/bin/env python3
"""Regenera content/commits.json (mapa de calor da seção "Contribuições").

Lê `git log` (branches, tags e remotos; sem stash) dos últimos 12 meses de cada repositório em ~/projetos
(ou na pasta passada como 1º argumento), filtra pelos e-mails do Gabriel,
deduplica por hash e grava SÓ contagens por dia. Nenhuma mensagem, título
ou hash de commit vai para o JSON.

Formato gerado:
  {
    "days":  [["AAAA-MM-DD", trabalho, pessoais], ...],  # começa num domingo
    "repos": 15                                           # repositórios com commits
  }

Uso:
  python3 scripts/gerar-commits.py            # usa ~/projetos
  python3 scripts/gerar-commits.py /outra/pasta
"""

from __future__ import annotations

import json
import subprocess
import sys
from collections import Counter, defaultdict
from datetime import date, timedelta
from pathlib import Path

RAIZ_PROJETO = Path(__file__).resolve().parent.parent
SAIDA = RAIZ_PROJETO / "content" / "commits.json"

# E-mails e repositórios de trabalho ficam num arquivo local (fora do git,
# porque o repositório é público). Modelo: scripts/commits.config.example.json
CONFIG = Path(__file__).resolve().parent / "commits.config.json"
if not CONFIG.exists():
    sys.exit(f"Crie {CONFIG.name} a partir de commits.config.example.json")
_cfg = json.loads(CONFIG.read_text(encoding="utf-8"))
EMAILS = set(_cfg["emails"])
TRABALHO = set(_cfg["repos_trabalho"])  # o resto conta como pessoal



def repositorios(base: Path) -> list[Path]:
    return sorted(p for p in base.iterdir() if (p / ".git").exists())


def commits(repo: Path, desde: date) -> list[tuple[str, str, str]]:
    """Devolve (hash, data, e-mail) de cada commit; a mensagem não é lida."""
    try:
        out = subprocess.run(
            [
                "git", "-C", str(repo), "log", "--branches", "--tags", "--remotes",
                f"--since={desde.isoformat()}",
                "--format=%H %ad %ae", "--date=short",
            ],
            capture_output=True, text=True, check=True,
        ).stdout
    except subprocess.CalledProcessError:
        return []
    linhas = []
    for linha in out.splitlines():
        partes = linha.split()
        if len(partes) == 3:
            linhas.append((partes[0], partes[1], partes[2].lower()))
    return linhas


def main() -> None:
    base = Path(sys.argv[1]).expanduser() if len(sys.argv) > 1 else Path.home() / "projetos"
    hoje = date.today()
    um_ano = hoje - timedelta(days=365)
    # A grade do mapa começa num domingo (linha 0 = domingo).
    inicio = um_ano - timedelta(days=(um_ano.weekday() + 1) % 7)

    vistos: set[str] = set()
    por_dia: dict[str, list[int]] = defaultdict(lambda: [0, 0])
    por_repo: Counter[str] = Counter()

    for repo in repositorios(base):
        nome = repo.name
        for h, dia, email in commits(repo, inicio):
            if email not in EMAILS or h in vistos:
                continue
            if not (inicio.isoformat() <= dia <= hoje.isoformat()):
                continue
            vistos.add(h)
            por_dia[dia][0 if nome in TRABALHO else 1] += 1
            por_repo[nome] += 1

    dias = []
    d = inicio
    while d <= hoje:
        w, p = por_dia.get(d.isoformat(), [0, 0])
        dias.append([d.isoformat(), w, p])
        d += timedelta(days=1)

    dados = {
        "days": dias,
        "repos": len(por_repo),
    }
    SAIDA.write_text(json.dumps(dados, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    total = sum(w + p for _, w, p in dias)
    print(f"{SAIDA.relative_to(RAIZ_PROJETO)}: {total} commits, {len(dias)} dias, {len(por_repo)} repositórios")


if __name__ == "__main__":
    main()
