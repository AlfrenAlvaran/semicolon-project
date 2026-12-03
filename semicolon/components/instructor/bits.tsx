"use client";

import { useState, type ReactNode } from "react";
import { Modal, Toast } from "@/components/admin/ui";
import { btn, input } from "@/lib/ui";

export const field = input;
export const smBtn = "!px-3 !py-2 !text-[0.88rem]";

// Shows a toast message; call notify("...") from any handler.
export function useToast() {
  const [msg, setMsg] = useState<string | null>(null);
  const node = msg ? <Toast message={msg} onClose={() => setMsg(null)} /> : null;
  return { notify: setMsg, toast: node };
}

export function FormModal({
  open,
  title,
  onClose,
  onSubmit,
  submitLabel = "Save",
  disabled,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  onSubmit: () => void;
  submitLabel?: string;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!disabled) onSubmit();
        }}
        className="flex flex-col gap-4"
      >
        {children}
        <div className="flex justify-end gap-2.5">
          <button type="button" onClick={onClose} className={btn.ghost}>
            Cancel
          </button>
          <button type="submit" disabled={disabled} className={btn.solid}>
            {submitLabel}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-xl border border-dashed border-line bg-white px-5 py-8 text-center text-ink-soft">{children}</p>;
}

export function Select({
  id,
  value,
  onChange,
  children,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  children: ReactNode;
}) {
  return (
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={input}>
      {children}
    </select>
  );
}
