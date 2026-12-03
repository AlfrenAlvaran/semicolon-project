"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { btnSm, card, td, th } from "./styles";

export { btnSm, card, td, th };

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-[clamp(1.7rem,3vw,2.2rem)] font-bold">{title}</h1>
        <p className="mt-1.5 max-w-[60ch] text-ink-soft">{description}</p>
      </div>
      {actions && <div className="flex flex-wrap gap-2.5">{actions}</div>}
    </div>
  );
}

type Tone = "green" | "red" | "yellow" | "blue" | "gray";

const TONES: Record<Tone, string> = {
  green: "bg-[#e1f5ec] text-[#0c5c3c]",
  red: "bg-[#fde8e6] text-[#8f1f19]",
  yellow: "bg-[#fff1c2] text-[#6b5200]",
  blue: "bg-[#e8edff] text-cobalt-dark",
  gray: "bg-paper-2 text-ink-soft",
};

export function Pill({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-[0.8rem] font-semibold ${TONES[tone]}`}>
      {children}
    </span>
  );
}

export function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className="group relative h-7 w-12 flex-none cursor-pointer rounded-full border-0 bg-[#b4bfd1] p-0 transition-colors aria-checked:bg-mint"
    >
      <span className="absolute left-[3px] top-[3px] size-[22px] rounded-full bg-white transition-transform group-aria-checked:translate-x-5" />
    </button>
  );
}

export function Toast({
  message,
  onUndo,
  onClose,
}: {
  message: string;
  onUndo?: () => void;
  onClose: () => void;
}) {
  useEffect(() => {
    const t = setTimeout(onClose, 7000);
    return () => clearTimeout(t);
  }, [message, onClose]);

  return (
    <div
      role="status"
      className="fixed bottom-5 left-1/2 z-50 flex max-w-[calc(100vw-32px)] -translate-x-1/2 items-center gap-4 rounded-[10px] bg-ink px-4 py-3 text-[0.95rem] text-white shadow-xl"
    >
      <span>{message}</span>
      {onUndo && (
        <button
          type="button"
          onClick={() => {
            onUndo();
            onClose();
          }}
          className="cursor-pointer rounded border-0 bg-transparent px-1 font-semibold text-marker underline underline-offset-4"
        >
          Undo
        </button>
      )}
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss"
        className="cursor-pointer rounded border-0 bg-transparent px-1 text-lg leading-none text-[#b9c4e2]"
      >
        ×
      </button>
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-auto w-[min(520px,calc(100vw-32px))] rounded-2xl border-0 bg-white p-0 text-ink shadow-2xl backdrop:bg-ink/50"
    >
      <div className="p-6">
        <h2 className="mb-5 text-2xl font-bold">{title}</h2>
        {children}
      </div>
    </dialog>
  );
}

export function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[0.95rem] font-semibold">
        {label}
      </label>
      {children}
      {hint && (
        <p className="text-sm text-ink-soft" id={`${id}-hint`}>
          {hint}
        </p>
      )}
    </div>
  );
}

export function SaveBar({
  dirty,
  onSave,
  onDiscard,
}: {
  dirty: boolean;
  onSave: () => void;
  onDiscard: () => void;
}) {
  if (!dirty) return null;
  return (
    <div
      role="region"
      aria-label="Unsaved changes"
      className="sticky bottom-4 z-10 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-ink bg-white px-5 py-3.5 shadow-lg"
    >
      <p className="font-semibold">You have unsaved changes.</p>
      <div className="flex gap-2.5">
        <button
          type="button"
          onClick={onDiscard}
          className="inline-flex cursor-pointer items-center rounded-[10px] border-2 border-line bg-transparent px-4 py-2.5 text-[0.95rem] font-semibold hover:border-ink"
        >
          Discard
        </button>
        <button
          type="button"
          onClick={onSave}
          className="inline-flex cursor-pointer items-center rounded-[10px] border-2 border-transparent bg-cobalt px-4 py-2.5 text-[0.95rem] font-semibold text-white hover:bg-cobalt-dark"
        >
          Save changes
        </button>
      </div>
    </div>
  );
}
