import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

import { BrandMark } from "@/components/BrandMark";

export function SiteHeader({ action }: { action: ReactNode }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/70 backdrop-blur-xl">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <BrandMark />
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold tracking-tight sm:text-base">
              Flight Price Notifier
            </span>
            <span className="hidden text-xs text-muted-foreground sm:block">機票降價通知</span>
          </span>
        </Link>
        <div className="shrink-0">{action}</div>
      </div>
    </header>
  );
}
