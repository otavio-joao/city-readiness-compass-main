import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface ScoreCardProps {
  score: number;
  nivel: string;
  faixa: string;
  foco: string;
}

export function ScoreCard({ score, nivel, faixa, foco }: ScoreCardProps) {
  const getScoreColor = () => {
    if (score >= 75) return "text-emerald-600";
    if (score >= 50) return "text-accent";
    if (score >= 30) return "text-amber-500";
    return "text-muted-foreground";
  };

  const getScoreGradient = () => {
    if (score >= 75) return "from-emerald-500 to-emerald-600";
    if (score >= 50) return "from-amber-500 to-amber-600";
    if (score >= 30) return "from-orange-400 to-orange-500";
    return "from-slate-400 to-slate-500";
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-card border border-border p-6 shadow-elegant">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent/10 to-transparent rounded-full -translate-y-8 translate-x-8" />
      
      <div className="relative">
        <p className="text-sm font-medium text-muted-foreground mb-2">
          Índice de Prontidão
        </p>
        
        <div className="flex items-end gap-2">
          <span className={cn("text-5xl font-bold font-heading", getScoreColor())}>
            {score}
          </span>
          <span className="text-lg text-muted-foreground mb-2">/100</span>
        </div>

        <div className="mt-4 space-y-3">
          <div className={cn(
            "inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-semibold bg-gradient-to-r text-primary-foreground",
            getScoreGradient()
          )}>
            {nivel}
          </div>
          
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">
              <span className="font-medium">Faixa:</span> {faixa}
            </p>
            <p className="text-xs text-muted-foreground">
              <span className="font-medium">Foco:</span> {foco}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface StatBadgeProps {
  icon?: LucideIcon;
  label: string;
  value: string | number;
  variant?: "default" | "accent" | "muted";
}

export function StatBadge({ icon: Icon, label, value, variant = "default" }: StatBadgeProps) {
  const variants = {
    default: "bg-secondary text-secondary-foreground border-border",
    accent: "bg-accent/10 text-accent border-accent/20",
    muted: "bg-muted text-muted-foreground border-border",
  };

  return (
    <div className={cn(
      "inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium",
      variants[variant]
    )}>
      {Icon && <Icon className="w-4 h-4" />}
      <span className="text-muted-foreground">{label}:</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
