import type { Respostas } from "@/types/questionnaire";
import {
  safeText,
  escapeHtml,
  nl2brEscaped,
  calcularScore,
  classificarPerfil,
  gerarRecomendacoes,
  gerarRoadmap3H,
} from "./questionnaire-utils";

export function gerarRelatorioHTML(respostas: Respostas): string {
  const score = calcularScore(respostas);
  const perfil = classificarPerfil(score);
  const recs = gerarRecomendacoes(respostas);
  const roadmap = gerarRoadmap3H(respostas);

  const linhasAtividades = safeText(respostas.atividades_principais)
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => `<li>${escapeHtml(l)}</li>`)
    .join("");

  return `<!doctype html>
<html lang="pt-br">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Relatório de Mapeamento Municipal</title>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --primary: #1e3a5f;
      --accent: #d97706;
      --bg: #f8fafc;
      --card: #ffffff;
      --text: #1e293b;
      --muted: #64748b;
      --border: #e2e8f0;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'DM Sans', system-ui, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
      padding: 40px;
    }
    .container { max-width: 900px; margin: 0 auto; }
    h1, h2, h3 { font-family: 'Playfair Display', Georgia, serif; }
    h1 { font-size: 2.5rem; color: var(--primary); margin-bottom: 8px; }
    h2 { font-size: 1.5rem; color: var(--primary); margin: 32px 0 16px; padding-bottom: 8px; border-bottom: 2px solid var(--border); }
    .header { margin-bottom: 32px; }
    .subtitle { color: var(--muted); font-size: 1.1rem; }
    .meta { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
    .pill {
      display: inline-flex;
      align-items: center;
      padding: 6px 14px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 100px;
      font-size: 13px;
      font-weight: 500;
    }
    .pill strong { margin-left: 4px; color: var(--primary); }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 20px 24px;
      margin: 12px 0;
      box-shadow: 0 1px 3px rgba(0,0,0,0.04);
    }
    .card-title { font-weight: 600; color: var(--primary); margin-bottom: 12px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    @media (max-width: 640px) { .grid { grid-template-columns: 1fr; } }
    .score-card { text-align: center; padding: 28px; }
    .score-value { font-size: 56px; font-weight: 700; color: var(--accent); line-height: 1; }
    .score-label { font-size: 13px; color: var(--muted); margin-top: 8px; }
    .profile-badge {
      display: inline-block;
      padding: 4px 12px;
      background: linear-gradient(135deg, var(--primary), #2d4a6f);
      color: white;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 600;
      margin-top: 12px;
    }
    ul, ol { margin: 8px 0 0 20px; }
    li { margin: 6px 0; }
    .small { font-size: 13px; color: var(--muted); }
    .label { font-weight: 600; color: var(--primary); }
    .footer { margin-top: 48px; padding-top: 24px; border-top: 1px solid var(--border); text-align: center; color: var(--muted); font-size: 12px; }
    @media print {
      body { padding: 20px; background: white; }
      .card { box-shadow: none; break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Relatório de Mapeamento Municipal</h1>
      <p class="subtitle">Diagnóstico de prontidão para desenvolvimento econômico e inovação</p>
      <div class="meta">
        <span class="pill">Município: <strong>${escapeHtml(safeText(respostas.municipio_nome) || "-")}</strong></span>
        <span class="pill">UF: <strong>${escapeHtml(safeText(respostas.municipio_estado) || "-")}</strong></span>
        <span class="pill">Gestão: <strong>${escapeHtml(safeText(respostas.periodo_gestao) || "-")}</strong></span>
      </div>
    </div>

    <div class="grid">
      <div class="card">
        <div class="card-title">Resumo do Município</div>
        <div class="small"><span class="label">População:</span> ${escapeHtml(safeText(respostas.municipio_populacao) || "-")}</div>
        <div class="small" style="margin-top: 8px;"><span class="label">Nicho principal:</span> ${escapeHtml(safeText(respostas.nicho_economico_principal) || "-")}</div>
        <div class="small" style="margin-top: 8px;"><span class="label">Empresa âncora:</span> ${escapeHtml(safeText(respostas.empresa_ancora_existe) || "-")}</div>
      </div>
      <div class="card score-card">
        <div class="small">Índice de Prontidão</div>
        <div class="score-value">${score}</div>
        <div class="score-label">de 100 pontos</div>
        <div class="profile-badge">${perfil.nivel}</div>
        <div class="small" style="margin-top: 12px;">Faixa: ${perfil.faixa} • ${perfil.foco}</div>
      </div>
    </div>

    <h2>Economia Local</h2>
    <div class="card">
      <div><span class="label">Nicho principal:</span> ${escapeHtml(safeText(respostas.nicho_economico_principal) || "-")}</div>
      <div style="margin-top: 12px;"><span class="label">Principais atividades econômicas:</span>
        <ul>${linhasAtividades || "<li>-</li>"}</ul>
      </div>
    </div>

    <h2>Projeto / Empresa Âncora</h2>
    <div class="card">
      <div><span class="label">Status:</span> ${escapeHtml(safeText(respostas.empresa_ancora_existe) || "-")}</div>
      <div style="margin-top: 8px;"><span class="label">Nome:</span> ${escapeHtml(safeText(respostas.empresa_ancora_nome) || "-")}</div>
      <div style="margin-top: 8px;"><span class="label">Setor:</span> ${escapeHtml(safeText(respostas.empresa_ancora_setor) || "-")}</div>
      <div style="margin-top: 8px;"><span class="label">Base:</span> ${escapeHtml(safeText(respostas.empresa_ancora_base) || "-")}</div>
      <div style="margin-top: 12px;"><span class="label">Detalhes:</span><br/>${nl2brEscaped(respostas.empresa_ancora_detalhes || "-")}</div>
      <div style="margin-top: 12px;"><span class="label">Potencial de parceria:</span> ${escapeHtml(safeText(respostas.empresa_ancora_inovacao) || "-")}</div>
    </div>

    <h2>Inovação e Desafios</h2>
    <div class="card">
      <div><span class="label">Áreas de inovação sugeridas:</span><br/>${nl2brEscaped(respostas.potencial_inovacao || "-")}</div>
      <div style="margin-top: 16px;"><span class="label">Principais desafios econômicos:</span><br/>${nl2brEscaped(respostas.desafios_principais || "-")}</div>
    </div>

    <h2>Recomendações Estratégicas</h2>
    <div class="card">
      <ol>
        ${recs.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
      </ol>
    </div>

    <h2>Roadmap — 3 Horizontes</h2>
    <div class="grid">
      <div class="card">
        <div class="card-title">Horizonte 1 (0–6 meses)</div>
        <ul>${roadmap.horizonte1.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
      </div>
      <div class="card">
        <div class="card-title">Horizonte 2 (6–18 meses)</div>
        <ul>${roadmap.horizonte2.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
      </div>
    </div>
    <div class="card">
      <div class="card-title">Horizonte 3 (18–36 meses)</div>
      <ul>${roadmap.horizonte3.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
    </div>

    <div class="footer">
      Relatório gerado automaticamente a partir do questionário de mapeamento municipal.
    </div>
  </div>
</body>
</html>`;
}
