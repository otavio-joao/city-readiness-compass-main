import { cn } from "@/lib/utils";
import type { Pergunta, Respostas } from "@/types/questionnaire";
import { safeText } from "@/lib/questionnaire-utils";
import { ESSENCIAIS } from "@/data/questions";

interface QuestionFieldProps {
  pergunta: Pergunta;
  value: string;
  onChange: (value: string) => void;
  index: number;
}

export function QuestionField({ pergunta, value, onChange, index }: QuestionFieldProps) {
  const isEssential = (ESSENCIAIS as readonly string[]).includes(pergunta.id);

  const baseInputStyles = cn(
    "w-full px-4 py-3 rounded-xl border-2 border-border bg-card",
    "transition-all duration-200",
    "placeholder:text-muted-foreground/60",
    "focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary",
    "hover:border-primary/30"
  );

  return (
    <div className="animate-fade-in" style={{ animationDelay: `${index * 30}ms` }}>
      <label className="block mb-3">
        <span className="text-base font-semibold text-foreground">
          {index + 1}. {pergunta.label}
        </span>
        {isEssential && (
          <span className="ml-1.5 text-destructive font-bold">*</span>
        )}
      </label>

      {pergunta.tipo === "textarea" ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(baseInputStyles, "resize-none min-h-[120px]")}
          rows={4}
          placeholder={pergunta.placeholder}
        />
      ) : pergunta.tipo === "select" ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(baseInputStyles, "appearance-none cursor-pointer")}
        >
          <option value="">-- Selecione uma opção --</option>
          {(pergunta.opcoes ?? []).map((op) => (
            <option key={op} value={op}>
              {op}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={pergunta.tipo}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={baseInputStyles}
          placeholder={pergunta.placeholder}
        />
      )}
    </div>
  );
}
