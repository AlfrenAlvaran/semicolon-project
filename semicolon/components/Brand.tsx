import { BRAND } from "@/lib/content";

type Props = {
  href?: string;
  dark?: boolean;
  small?: boolean;
};

export default function Brand({ href, dark = false, small = false }: Props) {
  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`grid size-8 place-items-center rounded-lg font-mono text-xl font-medium ${
          dark ? "bg-marker text-ink" : "bg-ink text-marker"
        }`}
      >
        ;
      </span>
      {BRAND}
    </>
  );
  const cls = `inline-flex items-center gap-2.5 font-display font-bold tracking-tight no-underline ${
    small ? "text-[1.1rem]" : "text-[1.3rem]"
  } ${dark ? "text-white" : "text-ink"}`;

  return href ? (
    <a href={href} className={cls} aria-label={`${BRAND} home`}>
      {inner}
    </a>
  ) : (
    <span className={cls}>{inner}</span>
  );
}
