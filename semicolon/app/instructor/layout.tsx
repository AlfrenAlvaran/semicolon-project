import type { Metadata } from "next";
import type { ReactNode } from "react";
import InstructorShell from "@/components/instructor/InstructorShell";
import { SUBMISSIONS } from "@/lib/instructor-data";

export const metadata: Metadata = {
  title: "Instructor | Semicolon",
  robots: { index: false, follow: false },
};

// TODO: protect everything under /instructor so only signed-in instructors can open it
// (for example with middleware that checks the user's role).
export default function InstructorLayout({ children }: { children: ReactNode }) {
  const pending = SUBMISSIONS.filter((s) => s.status === "needs-review").length;
  return <InstructorShell pendingCount={pending}>{children}</InstructorShell>;
}
