import type { Metadata } from "next";
import AuthShell from "@/components/AuthShell";
import LoginForm from "@/components/LoginForm";
import { BRAND } from "@/lib/content";

export const metadata: Metadata = {
  title: `Sign in | ${BRAND}`,
};

export default function LoginPage() {
  return (
    <AuthShell
      pitchTitle="Pick up where you left off."
      pitchBody="Your courses, submissions and test results are waiting."
    >
      <LoginForm />
    </AuthShell>
  );
}
