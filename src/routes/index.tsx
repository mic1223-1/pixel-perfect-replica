import { createFileRoute, Link } from "@tanstack/react-router";
import { BellRing, CalendarX2, Radar } from "lucide-react";

import { FadeIn } from "@/components/FadeIn";
import { FeatureCard } from "@/components/FeatureCard";
import { RouteArcs } from "@/components/RouteArcs";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";

const TITLE = "Flight Price Notifier 機票降價通知";
const DESCRIPTION =
  "設定航線與目標價，機票降價就通知你。Set a route and a target price — we email you when the fare drops.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  {
    icon: Radar,
    title: "盯緊熱門航線",
    subtitle: "Always-on route watching",
    description: "持續監控台北出發的熱門航線（東京、首爾），自動抓最低票價。",
  },
  {
    icon: BellRing,
    title: "達標自動通知",
    subtitle: "Target-price email alerts",
    description: "低於你設定的目標價，就寄 email 提醒你，附上立即訂購連結。",
  },
  {
    icon: CalendarX2,
    title: "隨時取消",
    subtitle: "Cancel anytime",
    description: "月訂閱制，不想用隨時停，沒有綁約。",
  },
];

function Index() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader
        action={
          <Button asChild className="shadow-glow">
            <Link to="/sign-in">Sign in / 登入</Link>
          </Button>
        }
      />

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-gradient-hero" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl px-4 pt-20 pb-16 text-center sm:px-6 sm:pt-28 sm:pb-20">
            <p className="animate-rise-in inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary-glow" />
              機票降價通知 · 台北出發
            </p>
            <h1
              className="animate-rise-in text-gradient-primary mt-6 text-4xl font-extrabold tracking-tight text-balance sm:text-6xl md:text-7xl"
              style={{ animationDelay: "80ms" }}
            >
              Flight Price Notifier
            </h1>
            <p
              className="animate-rise-in mx-auto mt-6 max-w-2xl text-xl font-medium text-balance sm:text-2xl"
              style={{ animationDelay: "160ms" }}
            >
              設定航線與目標價，機票降價就通知你
            </p>
            <p
              className="animate-rise-in mx-auto mt-3 max-w-xl text-base text-muted-foreground"
              style={{ animationDelay: "220ms" }}
            >
              Set a route and a target price — we email you when the fare drops.
            </p>
            <div
              className="animate-rise-in mt-9 flex flex-wrap items-center justify-center gap-3"
              style={{ animationDelay: "300ms" }}
            >
              <Button asChild size="lg" className="shadow-glow">
                <Link to="/sign-up">免費註冊 / Sign up</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#features">了解功能</a>
              </Button>
            </div>
            <div className="animate-rise-in mt-14" style={{ animationDelay: "380ms" }}>
              <RouteArcs />
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">不必天天查票價</h2>
            <p className="mt-3 text-muted-foreground">
              什麼時候飛都可以，只要票價低於預算 — 剩下的交給我們。
            </p>
          </FadeIn>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map((feature, index) => (
              <FadeIn key={feature.title} delay={index * 90} className="h-full">
                <FeatureCard {...feature} />
              </FadeIn>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-8 text-center text-sm text-muted-foreground sm:px-6">
          © 2026 Flight Price Notifier
        </div>
      </footer>
    </div>
  );
}
