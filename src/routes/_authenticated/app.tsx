import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { LogOut, Radar } from "lucide-react";

import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/app")({
  head: () => ({
    meta: [
      { title: "Dashboard — Flight Price Notifier" },
      { name: "description", content: "你的航線追蹤儀表板。" },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Dashboard — Flight Price Notifier" },
      { property: "og:description", content: "你的航線追蹤儀表板。" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AppPage,
});

function AppPage() {
  const { user } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    setSigningOut(true);
    // The signed-in layout sends the visitor home once the session is gone.
    const { error } = await supabase.auth.signOut();
    if (error) setSigningOut(false);
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader
        action={
          <Button variant="outline" onClick={handleSignOut} disabled={signingOut}>
            <LogOut className="size-4" aria-hidden="true" />
            Sign out / 登出
          </Button>
        }
      />

      <main className="relative flex-1 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-gradient-hero" aria-hidden="true" />
        <div className="animate-rise-in relative mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
          <h1 className="text-3xl font-bold tracking-tight break-words sm:text-4xl">
            Hi {user?.email}
          </h1>

          <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
            <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent text-primary-glow">
              <Radar className="size-5" aria-hidden="true" />
            </span>
            <p className="mt-5 text-lg leading-relaxed font-medium">
              你的航線追蹤儀表板即將上線 — 下一個里程碑會加上訂閱航線的功能。
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Your dashboard is coming soon. Route-subscription will be added in the next milestone.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
