import Brand from "./Brand";
import { BRAND } from "@/lib/content";
import { wrap } from "@/lib/ui";

const linkCls = "text-ink-soft no-underline hover:text-ink";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-8 gap-y-4`}>
        <Brand small />
        <nav aria-label="Footer" className="mr-auto flex flex-wrap gap-5">
          <a href="#roles" className={linkCls}>
            Who it&apos;s for
          </a>
          <a href="#how" className={linkCls}>
            How it works
          </a>
          <a href="#languages" className={linkCls}>
            Languages
          </a>
          <a href="/login" className={linkCls}>
            Sign in
          </a>
        </nav>
        <span className="text-[0.92rem] text-ink-soft">
          © {new Date().getFullYear()} {BRAND}
        </span>
      </div>
    </footer>
  );
}
