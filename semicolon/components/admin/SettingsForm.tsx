"use client";

import { useCallback, useState, type ReactNode } from "react";
import { Field, PageHeader, SaveBar, Switch, Toast, card } from "./ui";
import { input } from "@/lib/ui";

const DEFAULTS = {
  platformName: "Semicolon",
  supportEmail: "help@riverside.edu",
  timezone: "Asia/Singapore",
  studentSignup: true,
  instructorApproval: true,
  allowedDomains: "riverside.edu, student.riverside.edu",
  minPassword: 10,
  sessionMinutes: 60,
  adminTwoFactor: true,
  maxAttempts: 5,
  runnerTimeout: 10,
};

type Settings = typeof DEFAULTS;

function Section({ id, title, description, children }: { id: string; title: string; description: string; children: ReactNode }) {
  return (
    <section className={`${card} p-6`} aria-labelledby={id}>
      <h2 id={id} className="text-xl font-bold">
        {title}
      </h2>
      <p className="mb-5 mt-1 text-[0.95rem] text-ink-soft">{description}</p>
      <div className="flex flex-col gap-5">{children}</div>
    </section>
  );
}

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-6">
      <div>
        <p className="font-semibold">{label}</p>
        <p className="text-[0.92rem] text-ink-soft">{description}</p>
      </div>
      <Switch checked={checked} onChange={onChange} label={label} />
    </div>
  );
}

export default function SettingsForm() {
  const [saved, setSaved] = useState<Settings>(DEFAULTS);
  const [s, setS] = useState<Settings>(DEFAULTS);
  const [toast, setToast] = useState<string | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  const dirty = JSON.stringify(saved) !== JSON.stringify(s);
  const set = <K extends keyof Settings>(key: K, value: Settings[K]) => setS((prev) => ({ ...prev, [key]: value }));

  return (
    <>
      <PageHeader
        title="System settings"
        description="Rules that apply to everyone on the platform. Changes take effect after you save."
      />

      <div className="flex flex-col gap-6">
        <Section id="set-general" title="General" description="How the platform introduces itself.">
          <Field id="platform-name" label="Platform name">
            <input id="platform-name" className={input} value={s.platformName} onChange={(e) => set("platformName", e.target.value)} />
          </Field>
          <Field id="support-email" label="Support email" hint="Shown to people who need help signing in.">
            <input
              id="support-email"
              type="email"
              className={input}
              value={s.supportEmail}
              onChange={(e) => set("supportEmail", e.target.value)}
              aria-describedby="support-email-hint"
            />
          </Field>
          <Field id="timezone" label="Default time zone" hint="Used for due dates and reports.">
            <select id="timezone" className={input} value={s.timezone} onChange={(e) => set("timezone", e.target.value)} aria-describedby="timezone-hint">
              <option value="Asia/Singapore">Singapore (UTC+08:00)</option>
              <option value="Asia/Manila">Manila (UTC+08:00)</option>
              <option value="UTC">UTC</option>
              <option value="Europe/London">London</option>
              <option value="America/New_York">New York</option>
            </select>
          </Field>
        </Section>

        <Section id="set-reg" title="Registration" description="Who can create an account and what happens next.">
          <ToggleRow
            label="Let students sign up themselves"
            description="When off, administrators must add every student."
            checked={s.studentSignup}
            onChange={(v) => set("studentSignup", v)}
          />
          <ToggleRow
            label="Review instructor accounts before they go live"
            description="New instructors wait in the Registrations queue until you approve them."
            checked={s.instructorApproval}
            onChange={(v) => set("instructorApproval", v)}
          />
          <Field id="domains" label="Allowed email domains" hint="Separate with commas. Leave empty to allow any email address.">
            <input id="domains" className={input} value={s.allowedDomains} onChange={(e) => set("allowedDomains", e.target.value)} aria-describedby="domains-hint" />
          </Field>
        </Section>

        <Section id="set-sec" title="Security" description="Password and session rules.">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="min-pass" label="Minimum password length" hint="Between 8 and 32 characters.">
              <input
                id="min-pass"
                type="number"
                min={8}
                max={32}
                className={input}
                value={s.minPassword}
                onChange={(e) => set("minPassword", Math.min(32, Math.max(8, Number(e.target.value) || 8)))}
                aria-describedby="min-pass-hint"
              />
            </Field>
            <Field id="session" label="Sign out inactive people after" hint="Minutes without activity.">
              <input
                id="session"
                type="number"
                min={5}
                max={480}
                className={input}
                value={s.sessionMinutes}
                onChange={(e) => set("sessionMinutes", Math.min(480, Math.max(5, Number(e.target.value) || 5)))}
                aria-describedby="session-hint"
              />
            </Field>
          </div>
          <ToggleRow
            label="Require two-step sign-in for administrators"
            description="Administrators confirm each sign-in with a code from their phone."
            checked={s.adminTwoFactor}
            onChange={(v) => set("adminTwoFactor", v)}
          />
        </Section>

        <Section id="set-sub" title="Submissions" description="Defaults for new exercises. Instructors can change them per exercise.">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="attempts" label="Attempts per exercise" hint="Between 1 and 20.">
              <input
                id="attempts"
                type="number"
                min={1}
                max={20}
                className={input}
                value={s.maxAttempts}
                onChange={(e) => set("maxAttempts", Math.min(20, Math.max(1, Number(e.target.value) || 1)))}
                aria-describedby="attempts-hint"
              />
            </Field>
            <Field id="runner" label="Default time limit per run" hint="Seconds, between 1 and 60.">
              <input
                id="runner"
                type="number"
                min={1}
                max={60}
                className={input}
                value={s.runnerTimeout}
                onChange={(e) => set("runnerTimeout", Math.min(60, Math.max(1, Number(e.target.value) || 1)))}
                aria-describedby="runner-hint"
              />
            </Field>
          </div>
        </Section>
      </div>

      <SaveBar
        dirty={dirty}
        onDiscard={() => setS(saved)}
        onSave={() => {
          setSaved(s);
          setToast("Settings saved.");
        }}
      />

      {toast && <Toast message={toast} onClose={closeToast} />}
    </>
  );
}
