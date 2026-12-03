// Shared Tailwind class strings so buttons and form fields look the same everywhere.

// Each variant sets its own border color, so two border-color utilities never compete.
const btnBase =
  "inline-flex items-center justify-center rounded-[10px] border-2 px-[18px] py-3 text-base font-semibold leading-none no-underline transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-60";

export const btn = {
  solid: `${btnBase} border-transparent bg-cobalt text-white hover:bg-cobalt-dark`,
  ghost: `${btnBase} border-line text-ink hover:border-ink`,
  marker: `${btnBase} border-transparent bg-marker text-ink hover:bg-[#ffe07a]`,
  outline: `${btnBase} border-white/50 text-white hover:border-white`,
};

export const btnLg = "!px-[22px] !py-[15px] !text-[1.0625rem]";

export const wrap = "mx-auto w-full max-w-[1160px] px-6";

export const sectionHeading = "text-[clamp(1.9rem,3.6vw,2.8rem)] font-bold";

export const input =
  "w-full rounded-[10px] border-2 border-line bg-white px-3.5 py-3 text-base font-medium text-ink hover:border-[#9aa7bd] focus-visible:border-cobalt focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-cobalt/25 aria-[invalid=true]:border-coral";

export const label = "text-[0.95rem] font-semibold";
export const hint = "text-sm text-ink-soft";
export const error = "text-sm font-medium text-coral";
export const link = "font-semibold text-cobalt-dark underline underline-offset-4";

export const alert =
  "rounded-[10px] border-2 border-coral bg-[#fde8e6] px-3.5 py-3 text-[0.95rem] text-[#8f1f19]";
export const notice =
  "rounded-[10px] border-2 border-marker bg-[#fff6d6] px-3.5 py-3 text-[0.92rem]";
export const success =
  "rounded-[10px] border-2 border-mint bg-[#e1f5ec] px-3.5 py-3 text-[0.95rem] text-[#0c5c3c]";
