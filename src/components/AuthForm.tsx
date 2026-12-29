import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Loader2, MailCheck } from "lucide-react";
import { z } from "zod";

import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

type Mode = "sign-in" | "sign-up";

const credentialsSchema = z.object({
  email: z.string().trim().email("請輸入有效的 Email。").max(255, "Email 太長了。"),
  password: z.string().min(8, "密碼至少需要 8 個字元。").max(72, "密碼最多 72 個字元。"),
});

const copy = {
  "sign-in": {
    title: "登入",
    subtitle: "Sign in to your account",
    submit: "Sign in / 登入",
    switchText: "還沒有帳號？",
    switchLabel: "註冊 / Sign up",
    switchTo: "/sign-up",
    autoComplete: "current-password",
  },
  "sign-up": {
    title: "建立帳號",
    subtitle: "Create your account",
    submit: "Sign up / 註冊",
    switchText: "已經有帳號了？",
    switchLabel: "登入 / Sign in",
    switchTo: "/sign-in",
    autoComplete: "new-password",
  },
} as const;

function friendlyError(message: string) {
  const lower = message.toLowerCase();
  if (lower.includes("invalid login credentials")) return "Email 或密碼不正確。";
  if (lower.includes("already registered")) return "這個 Email 已經註冊過了，請直接登入。";
  if (lower.includes("email not confirmed")) return "請先到信箱點擊確認信中的連結。";
  return message;
}

export function AuthForm({ mode }: { mode: Mode }) {
  const text = copy[mode];
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmationSent, setConfirmationSent] = useState(false);

  useEffect(() => {
    if (!loading && user) void navigate({ to: "/app", replace: true });
  }, [loading, user, navigate]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const parsed = credentialsSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "請檢查輸入的資料。");
      return;
    }

    setSubmitting(true);
    try {
      if (mode === "sign-up") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: parsed.data.email,
          password: parsed.data.password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (signUpError) {
          setError(friendlyError(signUpError.message));
          return;
        }
        if (!data.session) {
          setConfirmationSent(true);
          return;
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: parsed.data.email,
          password: parsed.data.password,
        });
        if (signInError) {
          setError(friendlyError(signInError.message));
          return;
        }
      }
      await navigate({ to: "/app", replace: true });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4 py-12">
      <div className="pointer-events-none absolute inset-0 bg-gradient-hero" aria-hidden="true" />
      <div className="animate-rise-in relative w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-3">
          <BrandMark />
          <span className="text-base font-semibold tracking-tight">Flight Price Notifier</span>
        </Link>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
          {confirmationSent ? (
            <div className="text-center">
              <span className="mx-auto inline-flex size-12 items-center justify-center rounded-xl bg-accent text-primary-glow">
                <MailCheck className="size-6" aria-hidden="true" />
              </span>
              <h1 className="mt-5 text-2xl font-bold tracking-tight">請到信箱確認</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                我們寄了一封確認信到 {email}，點擊信中的連結後就能登入。
              </p>
              <Button asChild variant="outline" className="mt-6 w-full">
                <Link to="/sign-in">前往登入 / Sign in</Link>
              </Button>
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-bold tracking-tight">{text.title}</h1>
              <p className="mt-1 text-sm text-muted-foreground">{text.subtitle}</p>

              <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">密碼 / Password</Label>
                  <Input
                    id="password"
                    type="password"
                    autoComplete={text.autoComplete}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                  />
                  {mode === "sign-up" ? (
                    <p className="text-xs text-muted-foreground">至少 8 個字元。</p>
                  ) : null}
                </div>

                {error ? (
                  <p
                    role="alert"
                    className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
                  >
                    {error}
                  </p>
                ) : null}

                <Button type="submit" className="w-full shadow-glow" disabled={submitting}>
                  {submitting ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
                  {text.submit}
                </Button>
              </form>
            </>
          )}
        </div>

        {confirmationSent ? null : (
          <p className="mt-6 text-center text-sm text-muted-foreground">
            {text.switchText}{" "}
            <Link to={text.switchTo} className="font-medium text-primary-glow hover:underline">
              {text.switchLabel}
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
