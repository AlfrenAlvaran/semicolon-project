import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { BRAND } from "@/lib/content";

export const metadata: Metadata = {
  title: `${BRAND} | Learn programming. Get graded by tests.`,
  description:
    "A programming learning platform where instructors publish lessons and exercises, students write and run code, and test cases grade the work.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
