import type { Metadata } from "next";
import AuthShell from "@/components/AuthShell";

import { BRAND } from "@/lib/content";
import VerifyCode from "@/components/VerifyCode";

export const metadata: Metadata = {
  title: `Verify email | ${BRAND}`,
  robots: { index: false, follow: false },
};

export default async function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;

  return (
    <AuthShell
      pitchTitle="One more step to get started."
      pitchBody="We sent a 6-digit code to your email so we know it's really you. Enter it to finish creating your account."
    >
      <VerifyCode email={email ?? ""} />
    </AuthShell>
  );
}