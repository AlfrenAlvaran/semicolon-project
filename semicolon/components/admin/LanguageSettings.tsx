"use client";

import { useCallback, useState, type FormEvent } from "react";
import { Field, Modal, PageHeader, SaveBar, Switch, Toast, card } from "./ui";
import { LANGUAGE_CONFIG, type Language } from "@/lib/admin-data";
import { btn, error as errorCls, input } from "@/lib/ui";

type ToastState = { message: string } | null;

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export default function LanguageSettings() {
  const [saved, setSaved] = useState<Language[]>(LANGUAGE_CONFIG);
  const [langs, setLangs] = useState<Language[]>(LANGUAGE_CONFIG);
  const [toast, setToast] = useState<ToastState>(null);
  const closeToast = useCallback(() => setToast(null), []);

  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: "", version: "", ext: "", command: "" });
  const [formErrors, setFormErrors] = useState<Partial<Record<"name" | "version" | "ext", string>>>({});

  const dirty = JSON.stringify(saved) !== JSON.stringify(langs);
  const enabledCount = langs.filter((l) => l.enabled).length;

  function update(id: string, patch: Partial<Language>) {
    setLangs((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  }

  function save() {
    setSaved(langs);
    setToast({ message: "Language settings saved." });
  }

  function addLanguage(e: FormEvent) {
    e.preventDefault();
    const errs: typeof formErrors = {};
    if (!form.name.trim()) errs.name = "Enter the language name.";
    else if (langs.some((l) => l.name.toLowerCase() === form.name.trim().toLowerCase()))
      errs.name = "This language is already in the list.";
    if (!form.version.trim()) errs.version = "Enter the version students will run.";
    if (!/^\.[a-z0-9+#]+$/i.test(form.ext.trim())) errs.ext = "Start with a dot, like .rb";
    setFormErrors(errs);
    if (Object.keys(errs).length) return;

    const lang: Language = {
      id: form.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name: form.name.trim(),
      version: form.version.trim(),
      ext: form.ext.trim(),
      enabled: false,
      timeoutSec: 10,
      memoryMb: 256,
      share: 0,
      passRate: 0,
    };
    setLangs((prev) => [...prev, lang]);
    setAdding(false);
    setForm({ name: "", version: "", ext: "", command: "" });
    setToast({ message: `${lang.name} added but switched off. Turn it on once the runner is ready, then save.` });
  }

  return (
    <>
      <PageHeader
        title="Programming languages"
        description="Choose which languages students can use, and how much time and memory each run gets."
        actions={
          <button type="button" className={btn.solid} onClick={() => setAdding(true)}>
            Add language
          </button>
        }
      />

      <p className="mb-4 text-[0.92rem] text-ink-soft" aria-live="polite">
        {enabledCount} of {langs.length} languages are on
      </p>

      <ul className="m-0 flex list-none flex-col gap-4 p-0">
        {langs.map((l) => (
          <li key={l.id} className={`${card} p-5`}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold">
                  {l.name}{" "}
                  <span className="ml-1 font-mono text-[0.85rem] font-normal text-ink-soft">
                    {l.version} · {l.ext}
                  </span>
                </h2>
                <p className="text-[0.9rem] text-ink-soft">
                  {l.enabled
                    ? l.share > 0
                      ? `${l.share}% of submissions`
                      : "No submissions yet"
                    : "Off. Students can't pick this language."}
                </p>
              </div>
              <Switch
                checked={l.enabled}
                onChange={(v) => update(l.id, { enabled: v })}
                label={`${l.name} ${l.enabled ? "on" : "off"}`}
              />
            </div>

            <div className={`mt-4 grid gap-4 border-t border-line pt-4 sm:grid-cols-2 ${l.enabled ? "" : "opacity-50"}`}>
              <Field id={`timeout-${l.id}`} label="Time limit per run" hint="Between 1 and 60 seconds.">
                <div className="flex items-center gap-2">
                  <input
                    id={`timeout-${l.id}`}
                    type="number"
                    min={1}
                    max={60}
                    disabled={!l.enabled}
                    className={`${input} max-w-[120px]`}
                    value={l.timeoutSec}
                    onChange={(e) => update(l.id, { timeoutSec: clamp(Number(e.target.value) || 1, 1, 60) })}
                    aria-describedby={`timeout-${l.id}-hint`}
                  />
                  <span className="text-ink-soft">seconds</span>
                </div>
              </Field>
              <Field id={`memory-${l.id}`} label="Memory limit per run" hint="Between 64 and 2048 MB.">
                <div className="flex items-center gap-2">
                  <input
                    id={`memory-${l.id}`}
                    type="number"
                    min={64}
                    max={2048}
                    step={64}
                    disabled={!l.enabled}
                    className={`${input} max-w-[120px]`}
                    value={l.memoryMb}
                    onChange={(e) => update(l.id, { memoryMb: clamp(Number(e.target.value) || 64, 64, 2048) })}
                    aria-describedby={`memory-${l.id}-hint`}
                  />
                  <span className="text-ink-soft">MB</span>
                </div>
              </Field>
            </div>
          </li>
        ))}
      </ul>

      <SaveBar dirty={dirty} onSave={save} onDiscard={() => setLangs(saved)} />

      <Modal open={adding} onClose={() => setAdding(false)} title="Add a language">
        <form onSubmit={addLanguage} noValidate className="flex flex-col gap-4">
          <Field id="lang-name" label="Language name">
            <input
              id="lang-name"
              className={input}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              aria-invalid={formErrors.name ? true : undefined}
              aria-describedby={formErrors.name ? "lang-name-error" : undefined}
            />
            {formErrors.name && (
              <p className={errorCls} id="lang-name-error">
                {formErrors.name}
              </p>
            )}
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="lang-version" label="Version">
              <input
                id="lang-version"
                className={input}
                value={form.version}
                onChange={(e) => setForm({ ...form, version: e.target.value })}
                aria-invalid={formErrors.version ? true : undefined}
                aria-describedby={formErrors.version ? "lang-version-error" : undefined}
              />
              {formErrors.version && (
                <p className={errorCls} id="lang-version-error">
                  {formErrors.version}
                </p>
              )}
            </Field>
            <Field id="lang-ext" label="File extension">
              <input
                id="lang-ext"
                className={input}
                placeholder=".rb"
                value={form.ext}
                onChange={(e) => setForm({ ...form, ext: e.target.value })}
                aria-invalid={formErrors.ext ? true : undefined}
                aria-describedby={formErrors.ext ? "lang-ext-error" : undefined}
              />
              {formErrors.ext && (
                <p className={errorCls} id="lang-ext-error">
                  {formErrors.ext}
                </p>
              )}
            </Field>
          </div>
          <Field id="lang-cmd" label="Run command (optional)" hint="How the code runner starts a program, for example: ruby {file}">
            <input
              id="lang-cmd"
              className={`${input} font-mono`}
              value={form.command}
              onChange={(e) => setForm({ ...form, command: e.target.value })}
              aria-describedby="lang-cmd-hint"
            />
          </Field>
          <div className="mt-2 flex justify-end gap-2.5">
            <button type="button" className={btn.ghost} onClick={() => setAdding(false)}>
              Cancel
            </button>
            <button type="submit" className={btn.solid}>
              Add language
            </button>
          </div>
        </form>
      </Modal>

      {toast && <Toast message={toast.message} onClose={closeToast} />}
    </>
  );
}
