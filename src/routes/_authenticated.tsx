import { useEffect, useRef } from "react";
import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";

import { useAuth } from "@/hooks/useAuth";

// Signed-in area. The session lives in the browser, so the check runs there:
// visitors without a session are sent to the sign-in page.
export const Route = createFileRoute("/_authenticated")({
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const wasSignedIn = useRef(false);

  useEffect(() => {
    if (loading) return;
    if (user) {
      wasSignedIn.current = true;
      return;
    }
    // Signing out goes home; arriving without a session goes to the sign-in page.
    void navigate({ to: wasSignedIn.current ? "/" : "/sign-in", replace: true });
  }, [loading, user, navigate]);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="size-6 animate-spin text-primary-glow" aria-label="Loading" />
      </div>
    );
  }

  return <Outlet />;
}
