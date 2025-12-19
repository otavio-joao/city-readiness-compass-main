import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface SectionHeaderProps {
  icon: LucideIcon;
  title: string;
  description?: string;
}

export function SectionHeader({ icon: Icon, title, description }: SectionHeaderProps) {
  return (
    <div className="flex items-start gap-4 mb-6">
      <div className="p-3 rounded-xl gradient-primary shadow-md">
        <Icon className="w-6 h-6 text-primary-foreground" />
      </div>
      <div>
        <h2 className="text-2xl font-bold font-heading text-foreground">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-muted-foreground">{description}</p>
        )}
      </div>
    </div>
  );
}
