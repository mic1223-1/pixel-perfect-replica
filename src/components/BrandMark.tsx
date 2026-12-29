import { Plane } from "lucide-react";

import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow",
        className,
      )}
    >
      <Plane className="size-4.5" aria-hidden="true" />
    </span>
  );
}
