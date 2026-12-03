import type { Metadata } from "next";
import AuthShell from "@/components/AuthShell";
import RegisterForm from "@/components/RegisterForm";
import { BRAND } from "@/lib/content";

export const metadata: Metadata = {
  title: `Create account | ${BRAND}`,
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string }>;
}) {
  const { role } = await searchParams;
  const initialRole = role === "instructor" ? "instructor" : "student";

  return (
    <AuthShell
      pitchTitle="Start learning to code, or start teaching it."
      pitchBody="Students solve exercises and see test results right away. Instructors build courses and review every submission."
    >
      <RegisterForm initialRole={initialRole} />
    </AuthShell>
  );
}
