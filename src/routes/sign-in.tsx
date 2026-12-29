import { createFileRoute } from "@tanstack/react-router";

import { AuthForm } from "@/components/AuthForm";

const TITLE = "登入 Sign in — Flight Price Notifier";
const DESCRIPTION = "登入 Flight Price Notifier，查看你的航線追蹤儀表板。";

export const Route = createFileRoute("/sign-in")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SignInPage,
});

function SignInPage() {
  return <AuthForm mode="sign-in" />;
}
