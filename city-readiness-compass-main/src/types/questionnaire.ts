export type Respostas = Record<string, string | number | undefined | null>;

export type Pergunta = {
  id: string;
  label: string;
  tipo: "text" | "number" | "select" | "textarea";
  placeholder?: string;
  opcoes?: string[];
  section?: string;
};

export type Perfil = {
  nivel: string;
  faixa: string;
  foco: string;
};

export type Roadmap = {
  horizonte1: string[];
  horizonte2: string[];
  horizonte3: string[];
};
