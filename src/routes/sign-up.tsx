import { createFileRoute } from "@tanstack/react-router";

import { AuthForm } from "@/components/AuthForm";

const TITLE = "註冊 Sign up — Flight Price Notifier";
const DESCRIPTION = "建立 Flight Price Notifier 帳號，機票降價就收到 email 通知。";

export const Route = createFileRoute("/sign-up")({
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
  component: SignUpPage,
});

function SignUpPage() {
  return <AuthForm mode="sign-up" />;
}
