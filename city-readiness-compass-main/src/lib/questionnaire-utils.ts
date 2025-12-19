import type { Respostas, Perfil, Roadmap } from "@/types/questionnaire";

export function safeText(v: unknown): string {
  return (v ?? "").toString().trim();
}

export function escapeHtml(str: unknown): string {
  return safeText(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function nl2brEscaped(str: unknown): string {
  return escapeHtml(str).replace(/\n/g, "<br/>");
}

export function downloadFile({
  filename,
  mime,
  content,
}: {
  filename: string;
  mime: string;
  content: string;
}) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function calcularScore(respostas: Respostas): number {
  let governanca = 0;
  if (safeText(respostas.secretaria_existe)) governanca += 10;
  if (safeText(respostas.secretaria_atual)) governanca += 15;

  let infraestrutura = 0;
  const infraLen = safeText(respostas.infraestrutura_disponivel).length;
  if (infraLen >= 80) infraestrutura = 20;
  else if (infraLen >= 30) infraestrutura = 14;
  else if (infraLen >= 10) infraestrutura = 9;

  let educacao = 0;
  const ed = safeText(respostas.educacao_tecnica);
  if (ed.includes("no município")) educacao = 20;
  else if (ed.includes("vizinho") || ed.includes("implant")) educacao = 14;

  let orcamento = 0;
  const rec = safeText(respostas.recursos_disponiveis);
  if (rec.includes("recursos próprios")) orcamento = 15;
  else if (rec.includes("captação externa")) orcamento = 12;
  else if (rec.includes("parcerias")) orcamento = 8;

  let ancora = 0;
  const a = safeText(respostas.empresa_ancora_existe);
  if (a.includes("já instalada")) ancora = 20;
  else if (a.includes("instalação")) ancora = 16;
  else if (a.includes("prevista") || a.includes("negociação")) ancora = 12;

  const raw = governanca + infraestrutura + educacao + orcamento + ancora;
  return Math.max(0, Math.min(100, Math.round(raw)));
}

export function classificarPerfil(score: number): Perfil {
  if (score >= 75)
    return {
      nivel: "Pronto para execução",
      faixa: "Alta",
      foco: "Implementar rápido + governança + indicadores",
    };
  if (score >= 50)
    return {
      nivel: "Pronto para implantação",
      faixa: "Média",
      foco: "Estruturar base (equipe, programas, parceiros)",
    };
  if (score >= 30)
    return {
      nivel: "Em estruturação",
      faixa: "Baixa",
      foco: "Organizar fundamentos (diagnóstico, priorização, quick wins)",
    };
  return {
    nivel: "Inicial",
    faixa: "Muito baixa",
    foco: "Mapear, mobilizar liderança e destravar capacidades mínimas",
  };
}

export function gerarRecomendacoes(respostas: Respostas): string[] {
  const nicho = safeText(respostas.nicho_economico_principal);
  const temAncora = !safeText(respostas.empresa_ancora_existe).includes("Não");

  const porNicho: Record<string, string[]> = {
    "Agricultura/Agronegócio": [
      "Programa Agro 4.0 (assistência técnica + dados + mercado local)",
      "Laboratório de mecanização leve e manutenção (microindústria)",
      "Cadeias curtas: compra local + logística + embalagem",
    ],
    "Comércio e Serviços": [
      "Digitalização do varejo (Pix/CRM/WhatsApp + gestão)",
      "Qualificação rápida para atendimento e produtividade",
      "Plataforma de compras públicas e fornecimento local",
    ],
    Turismo: [
      "Roteirização + calendário anual de eventos (dados + marketing)",
      "Capacitação em hospitalidade e economia criativa",
      "Produto turístico âncora (experiência) + parcerias regionais",
    ],
    Indústria: [
      "Programa de produtividade (Lean) para pequenas indústrias",
      "Formação técnica focada em manutenção, elétrica e automação",
      "Atração de fornecedores e compras locais",
    ],
    "Energia (solar, eólica, etc)": [
      "Centro de qualificação (instalação + O&M) e cadeia local",
      "Projetos públicos: eficiência energética em escolas e saúde",
      "Modelagem de PPP/ESCO (energia como serviço)",
    ],
    Mineração: [
      "Base de fornecedores (qualificação + compliance + segurança)",
      "Observatório de impactos (dados, emprego, renda, ESG)",
      "Capacitação técnica direcionada (operações e manutenção)",
    ],
    Tecnologia: [
      "Programa GovTech local (problemas públicos viram desafios)",
      "Incubação leve + tração (vendas B2G/B2B regional)",
      "Formação em dados, IA e automação de processos",
    ],
    "Economia Criativa": [
      "Circuito criativo (produção, distribuição e monetização)",
      "Marca territorial + eventos + marketplace",
      "Capacitação em design, audiovisual e vendas",
    ],
    "Múltiplos setores equilibrados": [
      "Portfólio 3 horizontes: 1 programa por eixo (agro/serviços/juventude)",
      "Observatório econômico (painel de dados municipal)",
      "Captação estruturada (editais, emendas, PPPs)",
    ],
  };

  const base = porNicho[nicho] ?? [
    "Painel de dados do município (economia, educação, emprego)",
    "Programa de qualificação rápida (30–90 dias) ligado ao nicho local",
    "Agenda de atração de investimentos e parcerias",
  ];

  const extras: string[] = [];
  if (temAncora) {
    extras.push(
      "Estruturar contrapartidas de inovação com a empresa âncora (desafios, labs, bolsas, compras locais)"
    );
    extras.push(
      "Criar Comitê de Desenvolvimento com âncora + setor produtivo + educação"
    );
  } else {
    extras.push(
      "Mapa de oportunidades para atrair 1 projeto âncora (solar, agroindústria, logística, turismo, etc.)"
    );
  }

  return [...base, ...extras];
}

export function gerarRoadmap3H(respostas: Respostas): Roadmap {
  const urg = safeText(respostas.urgencia_prioridade);
  const acelerado = urg.includes("Urgente") || urg.includes("Alta prioridade");

  return {
    horizonte1: acelerado
      ? [
          "Criar unidade mínima (coordenação + metas 90 dias)",
          "Inventário de ativos (infra, pessoas, parceiros)",
          "2 quick wins (um na economia, um na juventude)",
        ]
      : [
          "Diagnóstico final + priorização",
          "Mapa de parceiros e recursos",
          "Plano 180 dias",
        ],
    horizonte2: [
      "Implantar 2–3 programas estruturantes (por nicho)",
      "Modelo de governança (comitê + indicadores)",
      "Captação contínua (editais, emendas, PPP)",
    ],
    horizonte3: [
      "Consolidar marca territorial e portfólio de projetos",
      "Atrair/ancorar investimento estruturante",
      "Escalar formação e pipeline de projetos (anual)",
    ],
  };
}
