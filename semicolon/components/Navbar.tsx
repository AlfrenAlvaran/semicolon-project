import Brand from "./Brand";
import { btn, wrap } from "@/lib/ui";

const linkCls = "font-medium text-ink-soft no-underline hover:text-ink";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur">
      <a
        href="#main"
        className="absolute -top-16 left-4 z-20 rounded-md bg-ink px-3.5 py-2.5 text-white focus:top-3"
      >
        Skip to content
      </a>
      <div className={`${wrap} flex h-[68px] items-center justify-between gap-8`}>
        <Brand href="#" />
        <nav aria-label="Primary" className="mr-auto hidden gap-6 md:flex">
          <a href="#roles" className={linkCls}>
            Who it&apos;s for
          </a>
          <a href="#how" className={linkCls}>
            How it works
          </a>
          <a href="#languages" className={linkCls}>
            Languages
          </a>
        </nav>
        <div className="flex gap-2.5">
          <a href="/login" className={`${btn.ghost} hidden md:inline-flex`}>
            Sign in
          </a>
          <a href="/register" className={btn.solid}>
            Create account
          </a>
        </div>
      </div>
    </header>
  );
}
