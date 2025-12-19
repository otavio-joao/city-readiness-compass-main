import { useEffect, useMemo, useState } from "react";
import { 
  Download, 
  Save, 
  FileText, 
  Wand2, 
  ClipboardList,
  Building2,
  Lightbulb,
  Map,
  Target,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  BarChart3,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScoreCard, StatBadge } from "@/components/questionnaire/ScoreCard";
import { ProgressBar } from "@/components/questionnaire/ProgressBar";
import { QuestionField } from "@/components/questionnaire/QuestionField";
import { SectionHeader } from "@/components/questionnaire/SectionHeader";
import { RecommendationCard } from "@/components/questionnaire/RecommendationCard";
import type { Respostas } from "@/types/questionnaire";
import { 
  safeText, 
  downloadFile, 
  calcularScore, 
  classificarPerfil, 
  gerarRecomendacoes, 
  gerarRoadmap3H 
} from "@/lib/questionnaire-utils";
import { gerarRelatorioHTML } from "@/lib/report-generator";
import { perguntas, ESSENCIAIS, SECTIONS, EXAMPLE_DATA } from "@/data/questions";

export default function QuestionarioMapeamento() {
  const [respostas, setRespostas] = useState<Respostas>({});

  const respondidas = useMemo(
    () => Object.keys(respostas).filter((k) => safeText(respostas[k])).length,
    [respostas]
  );

  const progresso = useMemo(
    () => Math.round((respondidas / perguntas.length) * 100),
    [respondidas]
  );

  const completo = useMemo(
    () => ESSENCIAIS.every((id) => safeText(respostas[id])),
    [respostas]
  );

  const score = useMemo(() => calcularScore(respostas), [respostas]);
  const perfil = useMemo(() => classificarPerfil(score), [score]);
  const recs = useMemo(() => gerarRecomendacoes(respostas), [respostas]);
  const roadmap = useMemo(() => gerarRoadmap3H(respostas), [respostas]);

  const handleChange = (id: string, valor: string) => {
    setRespostas((prev) => ({ ...prev, [id]: valor }));
  };

  useEffect(() => {
    try {
      localStorage.setItem("mapeamento_draft_v1", JSON.stringify(respostas));
    } catch {
      // ignore
    }
  }, [respostas]);

  const carregarRascunho = () => {
    try {
      const raw = localStorage.getItem("mapeamento_draft_v1");
      if (!raw) return;
      setRespostas(JSON.parse(raw));
    } catch {
      // ignore
    }
  };

  const preencherExemplo = () => {
    setRespostas(EXAMPLE_DATA);
  };

  const exportarJSON = () => {
    const filename = `mapeamento-${safeText(respostas.municipio_nome) || "municipio"}-${Date.now()}.json`;
    downloadFile({
      filename,
      mime: "application/json",
      content: JSON.stringify(respostas, null, 2),
    });
  };

  const abrirRelatorioEmNovaAba = (opts?: { autoPrint?: boolean }) => {
    const html = gerarRelatorioHTML(respostas);
    const w = window.open("", "_blank");
    if (!w) {
      alert("Não consegui abrir uma nova aba/janela para o relatório. Libere popups e tente novamente.");
      return;
    }
    w.document.open();
    w.document.write(html);
    w.document.close();
    w.focus();
    if (opts?.autoPrint) {
      setTimeout(() => {
        try {
          w.print();
        } catch {
          // ignore
        }
      }, 600);
    }
  };

  const exportarRelatorioHTML = () => {
    const html = gerarRelatorioHTML(respostas);
    const filename = `relatorio-${safeText(respostas.municipio_nome) || "municipio"}-${Date.now()}.html`;
    downloadFile({ filename, mime: "text/html;charset=utf-8", content: html });
    abrirRelatorioEmNovaAba();
  };

  // Group questions by section
  const questionsBySection = useMemo(() => {
    const grouped: Record<string, typeof perguntas> = {};
    perguntas.forEach((p) => {
      const section = p.section || "Outros";
      if (!grouped[section]) grouped[section] = [];
      grouped[section].push(p);
    });
    return grouped;
  }, []);

  const sectionIcons: Record<string, typeof Building2> = {
    [SECTIONS.identificacao]: Building2,
    [SECTIONS.governanca]: ClipboardList,
    [SECTIONS.economia]: TrendingUp,
    [SECTIONS.ancora]: Target,
    [SECTIONS.inovacao]: Lightbulb,
    [SECTIONS.infraestrutura]: Map,
    [SECTIONS.orcamento]: BarChart3,
    [SECTIONS.visao]: Sparkles,
  };

  return (
    <div className="min-h-screen gradient-background">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold font-heading text-foreground">
                Mapeamento Municipal
              </h1>
              <p className="text-sm text-muted-foreground">
                Diagnóstico de prontidão para desenvolvimento econômico
              </p>
            </div>
            <div className="flex items-center gap-2">
              <StatBadge 
                icon={CheckCircle2} 
                label="Respondidas" 
                value={`${respondidas}/${perguntas.length}`} 
              />
              <StatBadge 
                icon={BarChart3} 
                label="Índice" 
                value={score} 
                variant="accent" 
              />
            </div>
          </div>
          <div className="mt-4">
            <ProgressBar value={progresso} label="Progresso do questionário" />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Dashboard Summary */}
        <section className="mb-10 animate-slide-up">
          <div className="grid md:grid-cols-3 gap-6">
            <ScoreCard 
              score={score} 
              nivel={perfil.nivel} 
              faixa={perfil.faixa} 
              foco={perfil.foco} 
            />
            
            <RecommendationCard
              title="Recomendações"
              items={recs.slice(0, 4)}
              variant="primary"
              icon={<Lightbulb className="w-4 h-4 text-primary" />}
            />

            <RecommendationCard
              title="Próximos Passos (H1)"
              items={roadmap.horizonte1}
              variant="secondary"
              icon={<Calendar className="w-4 h-4 text-accent" />}
            />
          </div>
        </section>

        {/* Action Buttons */}
        <section className="mb-10 p-6 rounded-2xl bg-card border border-border shadow-elegant animate-slide-up" style={{ animationDelay: "100ms" }}>
          <div className="flex flex-wrap gap-3">
            <Button onClick={preencherExemplo} variant="accent">
              <Wand2 className="w-4 h-4" />
              Preencher exemplo
            </Button>

            <Button onClick={carregarRascunho} variant="outline">
              <Save className="w-4 h-4" />
              Carregar rascunho
            </Button>

            <Button onClick={exportarJSON} disabled={!completo} variant={completo ? "success" : "secondary"}>
              <Download className="w-4 h-4" />
              Exportar JSON
            </Button>

            <Button onClick={exportarRelatorioHTML} disabled={!completo}>
              <FileText className="w-4 h-4" />
              Gerar Relatório
            </Button>
          </div>

          {!completo && (
            <div className="mt-4 flex items-center gap-2 text-sm text-amber-700 bg-amber-50 border border-amber-200 px-4 py-3 rounded-xl">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>Preencha os campos essenciais (*) para liberar a exportação</span>
            </div>
          )}
        </section>

        {/* Questions by Section */}
        {Object.entries(questionsBySection).map(([section, questions], sectionIndex) => {
          const Icon = sectionIcons[section] || ClipboardList;
          const startIndex = perguntas.findIndex(p => p.id === questions[0].id);
          
          return (
            <section 
              key={section} 
              className="mb-8 p-6 md:p-8 rounded-2xl bg-card border border-border shadow-elegant animate-slide-up"
              style={{ animationDelay: `${(sectionIndex + 2) * 100}ms` }}
            >
              <SectionHeader 
                icon={Icon} 
                title={section} 
              />
              
              <div className="space-y-6">
                {questions.map((pergunta, i) => (
                  <QuestionField
                    key={pergunta.id}
                    pergunta={pergunta}
                    value={safeText(respostas[pergunta.id])}
                    onChange={(val) => handleChange(pergunta.id, val)}
                    index={startIndex + i}
                  />
                ))}
              </div>
            </section>
          );
        })}

        {/* Help Section */}
        <section className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border-2 border-primary/10 animate-slide-up">
          <h3 className="font-bold text-foreground mb-4 flex items-center gap-2 font-heading text-lg">
            <Sparkles className="w-5 h-5 text-accent" />
            Como testar rápido
          </h3>
          <ol className="text-sm text-muted-foreground space-y-2 list-decimal pl-5">
            <li>
              Clique em <strong className="text-foreground">Preencher exemplo</strong> para simular um município.
            </li>
            <li>Edite 2–3 campos e veja o índice/prioridades mudarem em tempo real.</li>
            <li>
              Quando os campos essenciais (*) estiverem preenchidos, exporte JSON e gere o relatório.
            </li>
          </ol>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          Mapeamento Municipal — Ferramenta de diagnóstico para desenvolvimento econômico
        </div>
      </footer>
    </div>
  );
}
