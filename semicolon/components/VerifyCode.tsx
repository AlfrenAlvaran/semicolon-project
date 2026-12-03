"use client";

// UI only. The two TODO comments below are where your API calls go.

import { useEffect, useRef, useState, type ClipboardEvent, type KeyboardEvent } from "react";
import { alert, btn, btnLg, input, link, success } from "@/lib/ui";

const LENGTH = 6;
const RESEND_SECONDS = 30;

export default function VerifyCode({ email }: { email: string }) {
  const [digits, setDigits] = useState<string[]>(Array(LENGTH).fill(""));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(RESEND_SECONDS);
  const [resent, setResent] = useState(false);
  const [done, setDone] = useState(false);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    refs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const code = digits.join("");

  function setAt(i: number, v: string) {
    setDigits((d) => d.map((x, j) => (j === i ? v : x)));
  }

  function onChange(i: number, raw: string) {
    const v = raw.replace(/\D/g, "").slice(-1);
    setAt(i, v);
    setError("");
    if (v && i < LENGTH - 1) refs.current[i + 1]?.focus();
  }

  function onKeyDown(i: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[i] && i > 0) {
      refs.current[i - 1]?.focus();
      setAt(i - 1, "");
    } else if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus();
    else if (e.key === "ArrowRight" && i < LENGTH - 1) refs.current[i + 1]?.focus();
  }

  function onPaste(e: ClipboardEvent<HTMLInputElement>) {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, LENGTH);
    if (!pasted) return;
    e.preventDefault();
    setDigits(Array.from({ length: LENGTH }, (_, i) => pasted[i] ?? ""));
    setError("");
    refs.current[Math.min(pasted.length, LENGTH - 1)]?.focus();
  }

  async function onSubmit() {
    if (code.length !== LENGTH) {
      setError("Enter all 6 digits.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      // TODO: verify the code with your API, for example:
      // const res = await fetch("/api/auth/verify", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email, code }),
      // });
      // if (!res.ok) throw new Error((await res.json()).message ?? "That code is not right.");
      await new Promise((r) => setTimeout(r, 600));
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
      setDigits(Array(LENGTH).fill(""));
      refs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  }

  function resend() {
    // TODO: ask your API to email a new code, for example fetch("/api/auth/send-code", { ... }).
    setCooldown(RESEND_SECONDS);
    setResent(true);
    setDigits(Array(LENGTH).fill(""));
    setError("");
    refs.current[0]?.focus();
  }

  if (done) {
    return (
      <>
        <h2 className="text-[2rem] font-bold">Email verified</h2>
        <p className={`${success} mt-6`} role="status">
          Thanks. Your email address is confirmed.
        </p>
        <p className="mt-6">
          <a href="/login" className={link}>
            Go to sign in
          </a>
        </p>
      </>
    );
  }

  return (
    <>
      <h2 className="text-[2rem] font-bold">Check your email</h2>
      <p className="mt-2 text-ink-soft">
        We sent a 6-digit code to{" "}
        {email ? <strong className="text-ink">{email}</strong> : "your email address"}. It works for 10 minutes.
      </p>

      <form
        className="mt-7 flex flex-col gap-4.5"
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        noValidate
      >
        {error && (
          <p className={alert} role="alert">
            {error}
          </p>
        )}
        {resent && !error && (
          <p className={success} role="status">
            A new code is on its way.
          </p>
        )}

        <fieldset className="m-0 border-0 p-0">
          <legend className="mb-2 text-[0.95rem] font-semibold">Verification code</legend>
          <div className="flex gap-2.5">
            {digits.map((d, i) => (
              <input
                key={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                value={d}
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete={i === 0 ? "one-time-code" : "off"}
                maxLength={1}
                aria-label={`Digit ${i + 1} of ${LENGTH}`}
                aria-invalid={error ? true : undefined}
                className={`${input} px-0! text-center font-mono text-2xl!`}
                onChange={(e) => onChange(i, e.target.value)}
                onKeyDown={(e) => onKeyDown(i, e)}
                onPaste={onPaste}
                onFocus={(e) => e.target.select()}
              />
            ))}
          </div>
        </fieldset>

        <button type="submit" className={`${btn.solid} ${btnLg} w-full`} disabled={loading}>
          {loading ? "Checking…" : "Verify email"}
        </button>
      </form>

      <p className="mt-6 text-ink-soft">
        Didn&apos;t get it?{" "}
        {cooldown > 0 ? (
          <span>Resend in {cooldown}s</span>
        ) : (
          <button type="button" onClick={resend} className={`${link} cursor-pointer border-0 bg-transparent p-0`}>
            Send a new code
          </button>
        )}
      </p>
      <p className="mt-2">
        <a href="/register" className={link}>
          Use a different email
        </a>
      </p>
    </>
  );
}