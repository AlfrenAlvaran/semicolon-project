"use client";

import { useState } from "react";
import { error as errorCls, hint as hintCls, input, label as labelCls } from "@/lib/ui";

type Props = {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  hint?: string;
  autoComplete: "current-password" | "new-password";
};

export default function PasswordField({ id, label, value, onChange, error, hint, autoComplete }: Props) {
  const [shown, setShown] = useState(false);
  const describedBy =
    [hint && !error ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          className={`${input} pr-[76px]`}
          type={shown ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        />
        <button
          type="button"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-md border-0 bg-transparent px-2.5 py-2 text-[0.88rem] font-semibold leading-none text-cobalt-dark"
          onClick={() => setShown((s) => !s)}
          aria-pressed={shown}
          aria-label={`${shown ? "Hide" : "Show"} ${label.toLowerCase()}`}
        >
          {shown ? "Hide" : "Show"}
        </button>
      </div>
      {hint && !error && (
        <p className={hintCls} id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className={errorCls} id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
