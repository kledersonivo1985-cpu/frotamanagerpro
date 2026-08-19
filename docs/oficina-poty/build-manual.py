#!/usr/bin/env python3
"""Gera o manual único da Oficina Poty (HTML pronto para impressão / Salvar como PDF).

Uso:  python3 build-manual.py
Saída: MANUAL-OFICINA-POTY.html  (abrir no navegador → Ctrl+P → Salvar como PDF)
"""
import pathlib
import markdown

BASE = pathlib.Path(__file__).parent
OUT = BASE / "MANUAL-OFICINA-POTY.html"

ARQUIVOS = [
    ("00-PLANO-DE-ACAO.md", "Plano de Ação"),
    ("01-POP-MECANICO.md", "POP-01 Mecânico"),
    ("02-POP-PCM.md", "POP-02 PCM"),
    ("03-POP-ENGENHARIA.md", "POP-03 Engenharia"),
    ("04-POP-AUXILIAR-ALMOXARIFADO.md", "POP-04 Auxiliar e Almoxarifado"),
    ("05-CODIGO-CONDUTA.md", "Código de Conduta"),
    ("06-INDICADORES.md", "Indicadores e Ritual de Gestão"),
    ("07-CHECKLISTS.md", "Formulários e Checklists"),
    ("08-CRONOGRAMA-90-DIAS.md", "Cronograma 90 dias"),
    ("09-POP-ADMINISTRATIVO.md", "POP-09 Administrativo"),
]

CSS = """
:root{--bg:#fff;--fg:#1a1a2e;--accent:#2e86ab;--alert:#e74c3c;--ok:#27ae60;--warn:#f39c12;--line:#dfe3e8;--soft:#f5f7fa}
*{box-sizing:border-box}
body{margin:0;font-family:Calibri,"Segoe UI",Arial,sans-serif;color:var(--fg);background:var(--bg);line-height:1.55}
.page{max-width:900px;margin:0 auto;padding:32px 28px}
.capa{min-height:92vh;display:flex;flex-direction:column;justify-content:center;border-bottom:6px solid var(--accent)}
.capa h1{font-size:44px;line-height:1.1;margin:0 0 8px;letter-spacing:-.5px}
.capa .sub{font-size:20px;color:var(--accent);font-weight:600;margin-bottom:28px}
.capa dl{display:grid;grid-template-columns:170px 1fr;gap:6px 16px;font-size:15px;margin:0}
.capa dt{color:#6b7280}
.capa dd{margin:0;font-weight:600}
.tag{display:inline-block;background:var(--accent);color:#fff;padding:4px 12px;border-radius:3px;font-size:12px;
     letter-spacing:2px;text-transform:uppercase;margin-bottom:18px;font-weight:700}
h1{font-size:28px;border-bottom:3px solid var(--accent);padding-bottom:8px;margin-top:0}
h2{font-size:21px;margin-top:34px;color:var(--accent);border-bottom:1px solid var(--line);padding-bottom:5px}
h3{font-size:17px;margin-top:24px}
h4{font-size:15px;margin-top:18px;color:#4b5563}
table{border-collapse:collapse;width:100%;margin:14px 0;font-size:13.5px}
th{background:var(--soft);text-align:left;font-weight:700;border-bottom:2px solid var(--accent)}
th,td{padding:7px 9px;border:1px solid var(--line);vertical-align:top}
tbody tr:nth-child(even){background:#fafbfc}
code{background:var(--soft);padding:1px 5px;border-radius:3px;font-size:13px}
pre{background:var(--soft);border-left:4px solid var(--accent);padding:14px 16px;overflow-x:auto;
    font-size:12.5px;line-height:1.45;border-radius:0 4px 4px 0}
pre code{background:none;padding:0}
blockquote{border-left:4px solid var(--warn);background:#fffbf2;margin:16px 0;padding:10px 16px}
blockquote p{margin:4px 0}
ul,ol{padding-left:22px}
li{margin:4px 0}
hr{border:0;border-top:1px solid var(--line);margin:26px 0}
a{color:var(--accent)}
.sec{page-break-before:always;border-top:1px solid var(--line)}
.toc ol{font-size:16px;line-height:2}
.poster{page-break-before:always;text-align:center;padding-top:60px}
.poster h1{font-size:38px;border:0}
.poster .regras{list-style:none;padding:0;max-width:760px;margin:30px auto;text-align:left}
.poster .regras li{font-size:21px;font-weight:700;padding:14px 20px;margin:10px 0;background:var(--soft);
                   border-left:8px solid var(--accent);border-radius:0 5px 5px 0}
.poster .num{color:var(--accent);margin-right:12px}
.rodape{margin-top:40px;padding-top:12px;border-top:1px solid var(--line);font-size:12px;color:#6b7280;
        display:flex;justify-content:space-between}
@media print{
  body{font-size:11.5pt}
  .page{max-width:none;padding:0 8mm}
  .sec,.poster{page-break-before:always}
  table,pre,blockquote{page-break-inside:avoid}
  h2,h3{page-break-after:avoid}
  a{color:var(--fg);text-decoration:none}
  @page{size:A4;margin:14mm 10mm}
}
"""

POSTER = """
<section class="poster">
  <h1>REGRAS DE OURO<br>OFICINA POTY</h1>
  <ul class="regras">
    <li><span class="num">1</span>Sem OS não tem serviço.</li>
    <li><span class="num">2</span>Sem checklist o equipamento não sai do pátio.</li>
    <li><span class="num">3</span>Sem EPI não entra na área.</li>
    <li><span class="num">4</span>Peça só sai do almoxarifado vinculada a uma OS.</li>
    <li><span class="num">5</span>Equipamento só é liberado depois de testado.</li>
    <li><span class="num">6</span>Toda falha repetida vira análise de causa raiz.</li>
    <li><span class="num">7</span>Ferramenta usada é ferramenta guardada.</li>
    <li><span class="num">8</span>Preventiva não se cancela — se reprograma com registro.</li>
  </ul>
</section>
"""


def build() -> None:
    md = markdown.Markdown(extensions=["tables", "fenced_code", "toc", "sane_lists"])
    partes = []
    for nome, _titulo in ARQUIVOS:
        texto = (BASE / nome).read_text(encoding="utf-8")
        md.reset()
        partes.append(f'<section class="sec">{md.convert(texto)}</section>')

    toc = "".join(f"<li>{t}</li>" for _n, t in ARQUIVOS)
    html = f"""<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Manual da Oficina Poty</title>
<style>{CSS}</style>
</head>
<body>
<div class="page">
  <section class="capa">
    <span class="tag">Manual Operacional</span>
    <h1>Oficina Poty</h1>
    <div class="sub">Plano de ação, procedimentos e conduta</div>
    <dl>
      <dt>Cliente</dt><dd>Construtora Poty</dd>
      <dt>Elaboração</dt><dd>K Soluções Comerciais</dd>
      <dt>Versão</dt><dd>1.0</dd>
      <dt>Escopo</dt><dd>Oficina central, frota rodoviária e linha amarela</dd>
      <dt>Revisão</dt><dd>Trimestral</dd>
    </dl>
  </section>

  <section class="sec toc">
    <h1>Conteúdo</h1>
    <ol>{toc}</ol>
    <p>Impressão: abra no navegador e use <strong>Ctrl+P → Salvar como PDF</strong> (A4, margens padrão).
    Os formulários da seção de checklists foram desenhados para impressão em folha avulsa.</p>
  </section>

  {"".join(partes)}
  {POSTER}

  <div class="rodape">
    <span>Manual da Oficina Poty · v1.0</span>
    <span>K Soluções Comerciais</span>
  </div>
</div>
</body>
</html>"""
    OUT.write_text(html, encoding="utf-8")
    print(f"gerado: {OUT}  ({len(html)/1024:.0f} KB)")


if __name__ == "__main__":
    build()
