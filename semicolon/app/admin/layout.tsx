import type { Metadata } from "next";
import type { ReactNode } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { REGISTRATIONS } from "@/lib/admin-data";

export const metadata: Metadata = {
  title: "Administration | Semicolon",
  robots: { index: false, follow: false },
};

// TODO: protect everything under /admin so only Super Administrators can open it
// (for example with middleware that checks the signed-in user's role).
export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AdminShell pendingCount={REGISTRATIONS.length}>{children}</AdminShell>;
}
