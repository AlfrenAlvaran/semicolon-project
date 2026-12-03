"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import Brand from "@/components/Brand";

const ICONS = {
  overview: "M3 3h6v6H3zM11 3h6v6h-6zM3 11h6v6H3zM11 11h6v6h-6z",
  analytics: "M3 17V9m5 8V4m5 13v-6m5 6V7",
  users: "M7 8a3 3 0 100-6 3 3 0 000 6zM2 17c0-3 2.2-5 5-5s5 2 5 5M14 8a2.5 2.5 0 100-5M15 12c2 .4 3 2 3 5",
  registrations: "M4 3h12v14H4zM7 7h6M7 10h6M7 13h3",
  languages: "M7 6l-4 4 4 4M13 6l4 4-4 4",
  activity: "M2 10h4l2-6 4 12 2-6h4",
  settings: "M3 6h14M3 14h14M7 4v4M13 12v4",
} as const;

const NAV: { href: string; label: string; icon: keyof typeof ICONS }[] = [
  { href: "/admin", label: "Overview", icon: "overview" },
  { href: "/admin/analytics", label: "Analytics", icon: "analytics" },
  { href: "/admin/users", label: "Users", icon: "users" },
  { href: "/admin/registrations", label: "Registrations", icon: "registrations" },
  { href: "/admin/languages", label: "Languages", icon: "languages" },
  { href: "/admin/activity", label: "Activity log", icon: "activity" },
  { href: "/admin/settings", label: "Settings", icon: "settings" },
];

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="flex-none"
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

export default function AdminShell({ children, pendingCount }: { children: ReactNode; pendingCount: number }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
      {open && (
        <div className="fixed inset-0 z-20 bg-ink/50 lg:hidden" onClick={() => setOpen(false)} aria-hidden="true" />
      )}

      <aside
        id="admin-nav"
        className={`fixed inset-y-0 left-0 z-30 flex w-[260px] flex-col gap-8 bg-ink px-4 py-6 text-white transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="px-2">
          <Brand href="/admin" dark />
        </div>

        <nav aria-label="Admin" className="flex flex-1 flex-col gap-1">
          {NAV.map((item) => {
            const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-[10px] px-3 py-2.5 font-medium no-underline transition-colors ${
                  active ? "bg-white/15 text-white" : "text-[#b9c4e2] hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon name={item.icon} />
                <span className="flex-1">{item.label}</span>
                {item.href === "/admin/registrations" && pendingCount > 0 && (
                  <span className="rounded-full bg-marker px-2 py-0.5 text-[0.78rem] font-bold text-ink">
                    {pendingCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="rounded-[10px] bg-white/10 px-3 py-3 text-[0.9rem]">
          <p className="font-semibold">Amara Okafor</p>
          <p className="text-[#b9c4e2]">Super administrator</p>
          <Link href="/login" className="mt-2 inline-block font-semibold text-marker underline underline-offset-4">
            Sign out
          </Link>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b border-line bg-paper/90 px-4 backdrop-blur lg:hidden">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="admin-nav"
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-line bg-transparent px-3 py-1.5 font-semibold text-ink"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M2 4.5h14M2 9h14M2 13.5h14" />
            </svg>
            Menu
          </button>
          <span className="font-display font-bold">Administration</span>
        </header>

        <main id="main" className="mx-auto w-full max-w-[1100px] px-5 py-8 md:px-8 md:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
