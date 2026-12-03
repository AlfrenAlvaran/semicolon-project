"use client";

import { useState, type FormEvent } from "react";
import PasswordField from "./PasswordField";
import { alert, btn, btnLg, error as errorCls, input, label as labelCls, link } from "@/lib/ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = { email?: string; password?: string };

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  function validate(): Errors {
    const e: Errors = {};
    if (!email.trim()) e.email = "Enter your email address.";
    else if (!EMAIL_RE.test(email.trim())) e.email = "Enter an email address like name@school.edu.";
    if (!password) e.password = "Enter your password.";
    return e;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setFormError("");
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setLoading(true);
    try {
      // TODO: replace with your real sign-in call, for example:
      // const res = await fetch("/api/auth/login", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email: email.trim(), password, remember }),
      // });
      // if (!res.ok) throw new Error("Email or password is incorrect.");
      // const { role } = await res.json();
      // window.location.href = ROLE_HOME[role]; // student, instructor, admin, coordinator
      await new Promise((r) => setTimeout(r, 600));
      throw new Error("Sign-in isn't connected yet. Add your authentication API in LoginForm.tsx.");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <h2 className="text-[2rem] font-bold">Sign in</h2>
      <p className="mt-2 text-ink-soft">Use the email you registered with.</p>

      <form className="mt-7 flex flex-col gap-[18px]" onSubmit={onSubmit} noValidate>
        {formError && (
          <p className={alert} role="alert">
            {formError}
          </p>
        )}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className={labelCls}>
            Email address
          </label>
          <input
            id="email"
            name="email"
            className={input}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p className={errorCls} id="email-error">
              {errors.email}
            </p>
          )}
        </div>

        <PasswordField
          id="password"
          label="Password"
          value={password}
          onChange={setPassword}
          error={errors.password}
          autoComplete="current-password"
        />

        <div className="flex items-center justify-between">
          <label className="inline-flex cursor-pointer items-center gap-2 text-[0.95rem]">
            <input
              type="checkbox"
              className="size-[18px] accent-cobalt"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            Keep me signed in
          </label>
          <a href="/forgot-password" className={link}>
            Reset password
          </a>
        </div>

        <button type="submit" className={`${btn.solid} ${btnLg} w-full`} disabled={loading}>
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <p className="mt-6 text-ink-soft">
        New here?{" "}
        <a href="/register" className={link}>
          Create an account
        </a>
      </p>
    </>
  );
}
