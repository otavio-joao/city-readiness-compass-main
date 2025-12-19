import type { Pergunta } from "@/types/questionnaire";

export const ESSENCIAIS = [
  "municipio_nome",
  "municipio_estado",
  "nicho_economico_principal",
  "atividades_principais",
  "empresa_ancora_existe",
] as const;

export const SECTIONS = {
  identificacao: "Identificação do Município",
  governanca: "Governança e Estrutura",
  economia: "Economia Local",
  ancora: "Projeto / Empresa Âncora",
  inovacao: "Inovação e Desafios",
  infraestrutura: "Infraestrutura e Educação",
  orcamento: "Orçamento e Recursos",
  visao: "Visão e Prioridades",
} as const;

export const perguntas: Pergunta[] = [
  // Identificação
  {
    id: "municipio_nome",
    label: "Nome do Município",
    tipo: "text",
    placeholder: "Ex: Abaiara",
    section: SECTIONS.identificacao,
  },
  {
    id: "municipio_estado",
    label: "Estado (UF)",
    tipo: "text",
    placeholder: "Ex: CE",
    section: SECTIONS.identificacao,
  },
  {
    id: "municipio_populacao",
    label: "População Total",
    tipo: "number",
    placeholder: "Ex: 15000",
    section: SECTIONS.identificacao,
  },
  {
    id: "periodo_gestao",
    label: "Período da Gestão",
    tipo: "text",
    placeholder: "Ex: 2025-2028",
    section: SECTIONS.identificacao,
  },

  // Governança
  {
    id: "secretaria_existe",
    label: "Já existe alguma secretaria de desenvolvimento econômico ou inovação?",
    tipo: "select",
    opcoes: [
      "Não existe",
      "Existe secretaria de desenvolvimento",
      "Existe departamento dentro de outra secretaria",
      "Outro",
    ],
    section: SECTIONS.governanca,
  },
  {
    id: "secretaria_atual",
    label: "Se existe, qual é o nome e estrutura atual?",
    tipo: "textarea",
    placeholder: "Descreva brevemente a estrutura existente…",
    section: SECTIONS.governanca,
  },

  // Economia
  {
    id: "nicho_economico_principal",
    label: "Qual é o principal nicho econômico do município?",
    tipo: "select",
    opcoes: [
      "Agricultura/Agronegócio",
      "Comércio e Serviços",
      "Turismo",
      "Indústria",
      "Energia (solar, eólica, etc)",
      "Mineração",
      "Tecnologia",
      "Economia Criativa",
      "Múltiplos setores equilibrados",
      "Outro",
    ],
    section: SECTIONS.economia,
  },
  {
    id: "nicho_detalhamento",
    label: "Detalhe o nicho econômico principal",
    tipo: "textarea",
    placeholder: "Descreva os principais produtos, serviços, culturas agrícolas, tipos de comércio, etc.",
    section: SECTIONS.economia,
  },
  {
    id: "atividades_principais",
    label: "Liste as 5 principais atividades econômicas do município",
    tipo: "textarea",
    placeholder: "Ex:\n1. Agricultura familiar (milho, feijão, mandioca)\n2. Pequeno comércio varejista\n3. Serviços públicos\n4. Pecuária de pequeno porte\n5. Turismo religioso",
    section: SECTIONS.economia,
  },

  // Âncora
  {
    id: "empresa_ancora_existe",
    label: "Existe alguma grande empresa, projeto ou investimento estruturante no município?",
    tipo: "select",
    opcoes: [
      "Sim, já instalada",
      "Sim, em fase de instalação",
      "Sim, prevista/em negociação",
      "Não",
    ],
    section: SECTIONS.ancora,
  },
  {
    id: "empresa_ancora_nome",
    label: "Se sim, qual o nome da empresa/projeto?",
    tipo: "text",
    placeholder: "Ex: Complexo Solar Milagres - Lightsource bp",
    section: SECTIONS.ancora,
  },
  {
    id: "empresa_ancora_setor",
    label: "Qual o setor da empresa âncora?",
    tipo: "select",
    opcoes: [
      "Energia Solar",
      "Energia Eólica",
      "Indústria de Transformação",
      "Mineração",
      "Agroindústria",
      "Tecnologia/Software",
      "Logística/Distribuição",
      "Turismo/Hotelaria",
      "Outro",
    ],
    section: SECTIONS.ancora,
  },
  {
    id: "empresa_ancora_base",
    label: "A empresa âncora tem base tecnológica ou industrial?",
    tipo: "select",
    opcoes: [
      "Base tecnológica (inovação, software, energia limpa, biotech)",
      "Base industrial (manufatura, transformação, produção)",
      "Base agroindustrial",
      "Base de serviços",
      "Mista (tecnologia + indústria)",
      "Não se aplica",
    ],
    section: SECTIONS.ancora,
  },
  {
    id: "empresa_ancora_detalhes",
    label: "Detalhe o projeto âncora (investimento, empregos, impactos esperados)",
    tipo: "textarea",
    placeholder: "Ex: Investimento de R$ 500 milhões, 200 empregos diretos previstos, 150 MW, início operação em 2026…",
    section: SECTIONS.ancora,
  },
  {
    id: "empresa_ancora_inovacao",
    label: "Essa empresa pode ser mantenedora/parceira de projetos de inovação?",
    tipo: "select",
    opcoes: [
      "Sim, alta probabilidade",
      "Possivelmente",
      "Improvável",
      "Não sei ainda",
      "Não se aplica",
    ],
    section: SECTIONS.ancora,
  },

  // Inovação
  {
    id: "potencial_inovacao",
    label: "Que áreas de inovação fazem sentido para o município?",
    tipo: "textarea",
    placeholder: "Ex: Energia solar, agricultura 4.0, digitalização do comércio, educação tecnológica, startups de serviços, etc.",
    section: SECTIONS.inovacao,
  },
  {
    id: "desafios_principais",
    label: "Quais os 3 principais desafios econômicos do município?",
    tipo: "textarea",
    placeholder: "Ex:\n1. Baixa qualificação profissional\n2. Êxodo de jovens\n3. Falta de diversificação econômica",
    section: SECTIONS.inovacao,
  },

  // Infraestrutura
  {
    id: "infraestrutura_disponivel",
    label: "Que infraestrutura está disponível para inovação?",
    tipo: "textarea",
    placeholder: "Ex: Escolas com laboratórios, internet de qualidade, espaços públicos, centro cultural, quadras, galpões, etc.",
    section: SECTIONS.infraestrutura,
  },
  {
    id: "educacao_tecnica",
    label: "Existe escola técnica, universidade ou instituição de ensino profissionalizante?",
    tipo: "select",
    opcoes: [
      "Sim, no município",
      "Sim, em município vizinho",
      "Não existe na região",
      "Em fase de implantação",
    ],
    section: SECTIONS.infraestrutura,
  },
  {
    id: "educacao_detalhes",
    label: "Se existe, detalhe a instituição de ensino",
    tipo: "textarea",
    placeholder: "Nome, cursos oferecidos, quantidade de alunos…",
    section: SECTIONS.infraestrutura,
  },
  {
    id: "juventude_perfil",
    label: "Descreva brevemente o perfil da juventude local",
    tipo: "textarea",
    placeholder: "Ex: População jovem (15-29) representa X%, maioria com ensino médio, taxa de desemprego juvenil, interesse em tecnologia…",
    section: SECTIONS.infraestrutura,
  },

  // Orçamento
  {
    id: "orcamento_municipal",
    label: "Orçamento anual estimado do município (R$)",
    tipo: "text",
    placeholder: "Ex: R$ 50 milhões",
    section: SECTIONS.orcamento,
  },
  {
    id: "recursos_disponiveis",
    label: "Há orçamento disponível para investir na nova secretaria?",
    tipo: "select",
    opcoes: [
      "Sim, recursos próprios",
      "Sim, com captação externa",
      "Limitado, precisa de parcerias",
      "Ainda não definido",
    ],
    section: SECTIONS.orcamento,
  },

  // Visão
  {
    id: "visao_futuro",
    label: "Como você quer que o município seja reconhecido em 2028?",
    tipo: "textarea",
    placeholder: "Ex: Referência regional em energia limpa e inovação, polo de desenvolvimento econômico sustentável…",
    section: SECTIONS.visao,
  },
  {
    id: "urgencia_prioridade",
    label: "Qual a urgência e prioridade deste projeto?",
    tipo: "select",
    opcoes: [
      "Urgente - implementar em 2025",
      "Alta prioridade - implementar em 6 meses",
      "Média prioridade - planejar para 2026",
      "Estudo preliminar",
    ],
    section: SECTIONS.visao,
  },
  {
    id: "informacoes_adicionais",
    label: "Informações adicionais relevantes",
    tipo: "textarea",
    placeholder: "Qualquer contexto adicional que ajude a entender o município e suas oportunidades…",
    section: SECTIONS.visao,
  },
];

export const EXAMPLE_DATA = {
  municipio_nome: "Paço do Lumiar",
  municipio_estado: "MA",
  municipio_populacao: 125000,
  periodo_gestao: "2025-2028",
  secretaria_existe: "Existe departamento dentro de outra secretaria",
  secretaria_atual: "Há um departamento de desenvolvimento com equipe pequena (2-3 pessoas) e atuação reativa. Sem portfólio de projetos e sem indicadores recorrentes.",
  nicho_economico_principal: "Comércio e Serviços",
  nicho_detalhamento: "Comércio local, serviços, proximidade com São Luís e crescimento urbano. Potencial para GovTech e digitalização do atendimento.",
  atividades_principais: `1. Comércio varejista\n2. Serviços públicos\n3. Construção\n4. Serviços de saúde\n5. Serviços educacionais`,
  empresa_ancora_existe: "Sim, prevista/em negociação",
  empresa_ancora_nome: "Projeto âncora em negociação",
  empresa_ancora_setor: "Tecnologia/Software",
  empresa_ancora_base: "Base tecnológica (inovação, software, energia limpa, biotech)",
  empresa_ancora_detalhes: "Investimento estimado em R$ 50 milhões, 80 empregos diretos, foco em serviços digitais e operação em 2026.",
  empresa_ancora_inovacao: "Possivelmente",
  potencial_inovacao: "GovTech, digitalização de serviços, qualificação de jovens, automação de atendimento, dados para gestão.",
  desafios_principais: `1. Baixa qualificação técnica\n2. Dependência de serviços públicos\n3. Falta de indicadores e execução por projetos`,
  infraestrutura_disponivel: "Escolas com salas disponíveis, internet razoável em áreas centrais, prédios públicos que podem ser adaptados e espaços culturais.",
  educacao_tecnica: "Sim, em município vizinho",
  educacao_detalhes: "Cursos técnicos na região metropolitana; parceria com IF/UFMA para trilhas curtas e projetos práticos.",
  juventude_perfil: "Faixa 15–29 relevante; interesse em empregos formais e tecnologia; precisa de trilhas rápidas de qualificação + primeiro emprego.",
  orcamento_municipal: "R$ 220 milhões (estimativa)",
  recursos_disponiveis: "Sim, com captação externa",
  visao_futuro: "Ser referência regional em serviços públicos digitais e qualificação da juventude, com geração de emprego e ambiente favorável a negócios.",
  urgencia_prioridade: "Alta prioridade - implementar em 6 meses",
  informacoes_adicionais: "Interesse em projetos de inovação com impacto direto no cidadão e geração de emprego para juventude.",
};
