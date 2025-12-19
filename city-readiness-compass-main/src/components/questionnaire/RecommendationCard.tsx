import { cn } from "@/lib/utils";

interface RecommendationCardProps {
  title: string;
  items: string[];
  variant?: "primary" | "secondary";
  icon?: React.ReactNode;
}

export function RecommendationCard({ 
  title, 
  items, 
  variant = "primary",
  icon 
}: RecommendationCardProps) {
  const variants = {
    primary: "bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20",
    secondary: "bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20",
  };

  const titleColors = {
    primary: "text-primary",
    secondary: "text-accent",
  };

  return (
    <div className={cn(
      "rounded-2xl border p-5 transition-all duration-200 hover:shadow-md",
      variants[variant]
    )}>
      <div className="flex items-center gap-2 mb-4">
        {icon}
        <h3 className={cn("font-bold text-sm uppercase tracking-wide", titleColors[variant])}>
          {title}
        </h3>
      </div>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-foreground">
            <span className={cn(
              "mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0",
              variant === "primary" ? "bg-primary" : "bg-accent"
            )} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
