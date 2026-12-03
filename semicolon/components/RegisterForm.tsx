"use client";

import { useState, type FormEvent } from "react";
import PasswordField from "./PasswordField";
import {
  alert,
  btn,
  btnLg,
  error as errorCls,
  hint as hintCls,
  input,
  label as labelCls,
  link,
  notice,
  success,
} from "@/lib/ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type SignupRole = "student" | "instructor";

type Errors = Partial<Record<"name" | "email" | "password" | "confirm" | "terms" | "institution", string>>;

const ROLE_OPTIONS = [
  { id: "student", title: "Student", sub: "Join classes and solve exercises" },
  { id: "instructor", title: "Instructor", sub: "Teach courses and grade work" },
] as const;

export default function RegisterForm({ initialRole = "student" }: { initialRole?: SignupRole }) {
  const [role, setRole] = useState<SignupRole>(initialRole);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [institution, setInstitution] = useState("");
  const [classCode, setClassCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  function validate(): Errors {
    const e: Errors = {};
    if (!name.trim()) e.name = "Enter your full name.";
    if (!email.trim()) e.email = "Enter your email address.";
    else if (!EMAIL_RE.test(email.trim())) e.email = "Enter an email address like name@school.edu.";
    if (role === "instructor" && !institution.trim()) e.institution = "Enter your school or university.";
    if (password.length < 8) e.password = "Use at least 8 characters.";
    else if (!/[a-zA-Z]/.test(password) || !/\d/.test(password)) e.password = "Include at least one letter and one number.";
    if (confirm !== password) e.confirm = "Passwords don't match.";
    if (!terms) e.terms = "Accept the terms to create your account.";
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
      // TODO: replace with your real registration call, for example:
      // const res = await fetch("/api/auth/register", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({
      //     role, name: name.trim(), email: email.trim(), password,
      //     institution: role === "instructor" ? institution.trim() : undefined,
      //     classCode: role === "student" && classCode.trim() ? classCode.trim() : undefined,
      //   }),
      // });
      // if (!res.ok) throw new Error((await res.json()).message ?? "Registration failed.");
      await new Promise((r) => setTimeout(r, 600));
      setDone(true);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <>
        <h2 className="text-[2rem] font-bold">Account created</h2>
        <p className={`${success} mt-6`} role="status">
          {role === "instructor"
            ? `Thanks, ${name.trim()}. Your instructor account is waiting for administrator approval.`
            : `Welcome, ${name.trim()}. You can sign in now.`}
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
      <h2 className="text-[2rem] font-bold">Create your account</h2>
      <p className="mt-2 text-ink-soft">Pick the role that matches how you&apos;ll use the platform.</p>

      <form className="mt-7 flex flex-col gap-[18px]" onSubmit={onSubmit} noValidate>
        {formError && (
          <p className={alert} role="alert">
            {formError}
          </p>
        )}

        <fieldset className="m-0 grid min-w-0 gap-3 border-0 p-0 sm:grid-cols-2">
          <legend className={`${labelCls} mb-2 p-0`}>I am a</legend>
          {ROLE_OPTIONS.map((o) => (
            <label className="relative block" key={o.id}>
              <input
                type="radio"
                name="role"
                value={o.id}
                checked={role === o.id}
                onChange={() => setRole(o.id)}
                className="peer absolute inset-0 cursor-pointer opacity-0"
              />
              <span className="flex flex-col gap-0.5 rounded-[10px] border-2 border-line bg-white px-4 py-3.5 transition-colors peer-checked:border-cobalt peer-checked:bg-[#e8edff] peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-cobalt">
                <strong className="font-display text-[1.1rem]">{o.title}</strong>
                <span className="text-[0.88rem] text-ink-soft">{o.sub}</span>
              </span>
            </label>
          ))}
        </fieldset>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className={labelCls}>
            Full name
          </label>
          <input
            id="name"
            name="name"
            className={input}
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p className={errorCls} id="name-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className={labelCls}>
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={input}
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

        {role === "instructor" ? (
          <>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="institution" className={labelCls}>
                School or university
              </label>
              <input
                id="institution"
                name="institution"
                className={input}
                autoComplete="organization"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                aria-invalid={errors.institution ? true : undefined}
                aria-describedby={errors.institution ? "institution-error" : undefined}
              />
              {errors.institution && (
                <p className={errorCls} id="institution-error">
                  {errors.institution}
                </p>
              )}
            </div>
            <p className={notice}>An administrator reviews instructor accounts before you can publish courses.</p>
          </>
        ) : (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="classCode" className={labelCls}>
              Class code (optional)
            </label>
            <input
              id="classCode"
              name="classCode"
              className={input}
              autoComplete="off"
              value={classCode}
              onChange={(e) => setClassCode(e.target.value)}
              aria-describedby="classCode-hint"
            />
            <p className={hintCls} id="classCode-hint">
              Your instructor can give you one. You can also join a class later.
            </p>
          </div>
        )}

        <PasswordField
          id="password"
          label="Password"
          value={password}
          onChange={setPassword}
          error={errors.password}
          hint="At least 8 characters, with a letter and a number."
          autoComplete="new-password"
        />

        <PasswordField
          id="confirm"
          label="Confirm password"
          value={confirm}
          onChange={setConfirm}
          error={errors.confirm}
          autoComplete="new-password"
        />

        <div className="flex flex-col gap-1.5">
          <label className="inline-flex cursor-pointer items-center gap-2 text-[0.95rem]">
            <input
              type="checkbox"
              className="size-[18px] accent-cobalt"
              checked={terms}
              onChange={(e) => setTerms(e.target.checked)}
              aria-invalid={errors.terms ? true : undefined}
              aria-describedby={errors.terms ? "terms-error" : undefined}
            />
            <span>
              I accept the{" "}
              <a href="/terms" className={link}>
                terms of use
              </a>
            </span>
          </label>
          {errors.terms && (
            <p className={errorCls} id="terms-error">
              {errors.terms}
            </p>
          )}
        </div>

        <button type="submit" className={`${btn.solid} ${btnLg} w-full`} disabled={loading}>
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-ink-soft">
        Already have an account?{" "}
        <a href="/login" className={link}>
          Sign in
        </a>
      </p>
    </>
  );
}
