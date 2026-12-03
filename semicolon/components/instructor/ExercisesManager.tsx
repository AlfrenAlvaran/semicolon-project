"use client";

import { useState } from "react";
import { Field, Pill, card } from "@/components/admin/ui";
import { COURSES, EXERCISES, courseTitle, uid, type Exercise, type TestCase } from "@/lib/instructor-data";
import { btn } from "@/lib/ui";
import { Empty, FormModal, Select, field, smBtn, useToast } from "./bits";

type Form = { courseId: string; title: string; difficulty: Exercise["difficulty"]; statement: string; starter: string; tests: TestCase[] };

const newTest = (): TestCase => ({ id: uid("t"), input: "", expected: "", hidden: false, points: 1 });
const blank = (): Form => ({ courseId: COURSES[0].id, title: "", difficulty: "Easy", statement: "", starter: "", tests: [newTest()] });

export default function ExercisesManager() {
  const [items, setItems] = useState<Exercise[]>(EXERCISES);
  const [editing, setEditing] = useState<Exercise | "new" | null>(null);
  const [form, setForm] = useState<Form>(blank());
  const { notify, toast } = useToast();

  const testsOk = form.tests.length > 0 && form.tests.every((t) => t.expected.trim() !== "" && t.points > 0);
  const valid = form.title.trim() !== "" && form.statement.trim() !== "" && testsOk;

  function openForm(e: Exercise | "new") {
    setEditing(e);
    setForm(e === "new" ? blank() : { ...e, tests: e.tests.map((t) => ({ ...t })) });
  }

  function patchTest(id: string, patch: Partial<TestCase>) {
    setForm((f) => ({ ...f, tests: f.tests.map((t) => (t.id === id ? { ...t, ...patch } : t)) }));
  }

  function save() {
    if (editing === "new") {
      setItems((l) => [...l, { id: uid("e"), ...form }]);
      notify("Exercise created.");
    } else if (editing) {
      setItems((l) => l.map((x) => (x.id === editing.id ? { ...x, ...form } : x)));
      notify("Exercise updated.");
    }
    setEditing(null);
  }

  function remove(e: Exercise) {
    if (!window.confirm(`Delete "${e.title}" and its test cases?`)) return;
    setItems((l) => l.filter((x) => x.id !== e.id));
    notify("Exercise deleted.");
  }

  return (
    <>
      <div className="mb-5">
        <button type="button" className={btn.solid} onClick={() => openForm("new")}>
          New exercise
        </button>
      </div>

      {items.length === 0 ? (
        <Empty>No exercises yet.</Empty>
      ) : (
        <div className="flex flex-col gap-4">
          {items.map((e) => {
            const points = e.tests.reduce((n, t) => n + t.points, 0);
            return (
              <article key={e.id} className={`${card} p-5`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold">{e.title}</h2>
                    <p className="text-[0.9rem] text-ink-soft">
                      {courseTitle(e.courseId)} · {e.tests.length} test cases · {points} points
                    </p>
                  </div>
                  <Pill tone={e.difficulty === "Easy" ? "green" : e.difficulty === "Medium" ? "yellow" : "red"}>{e.difficulty}</Pill>
                </div>
                <p className="mt-2">{e.statement}</p>
                <details className="mt-3">
                  <summary className="cursor-pointer font-semibold text-cobalt-dark">Show test cases</summary>
                  <div className="mt-2 overflow-x-auto">
                    <table className="w-full border-collapse text-[0.92rem]">
                      <caption className="sr-only">Test cases for {e.title}</caption>
                      <thead>
                        <tr className="border-b border-line text-left text-ink-soft">
                          <th scope="col" className="py-2 pr-4 font-semibold">Input</th>
                          <th scope="col" className="py-2 pr-4 font-semibold">Expected output</th>
                          <th scope="col" className="py-2 pr-4 font-semibold">Points</th>
                          <th scope="col" className="py-2 font-semibold">Visible to students</th>
                        </tr>
                      </thead>
                      <tbody>
                        {e.tests.map((t) => (
                          <tr key={t.id} className="border-b border-line last:border-0">
                            <td className="py-2 pr-4 font-mono">{t.input || "(none)"}</td>
                            <td className="py-2 pr-4 font-mono">{t.expected}</td>
                            <td className="py-2 pr-4">{t.points}</td>
                            <td className="py-2">{t.hidden ? "Hidden" : "Shown"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </details>
                <div className="mt-4 flex gap-2">
                  <button type="button" className={`${btn.ghost} ${smBtn}`} onClick={() => openForm(e)} aria-label={`Edit ${e.title}`}>
                    Edit and tests
                  </button>
                  <button type="button" className={`${btn.ghost} ${smBtn} !text-coral`} onClick={() => remove(e)} aria-label={`Delete ${e.title}`}>
                    Delete
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <FormModal open={editing !== null} title={editing === "new" ? "New exercise" : "Edit exercise"} onClose={() => setEditing(null)} onSubmit={save} disabled={!valid}>
        <Field id="x-title" label="Title">
          <input id="x-title" className={field} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="x-course" label="Course">
            <Select id="x-course" value={form.courseId} onChange={(v) => setForm({ ...form, courseId: v })}>
              {COURSES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </Select>
          </Field>
          <Field id="x-diff" label="Difficulty">
            <Select id="x-diff" value={form.difficulty} onChange={(v) => setForm({ ...form, difficulty: v as Exercise["difficulty"] })}>
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </Select>
          </Field>
        </div>
        <Field id="x-stmt" label="Problem statement">
          <textarea id="x-stmt" rows={3} className={field} value={form.statement} onChange={(e) => setForm({ ...form, statement: e.target.value })} />
        </Field>
        <Field id="x-start" label="Starter code">
          <textarea id="x-start" rows={3} className={`${field} font-mono`} value={form.starter} onChange={(e) => setForm({ ...form, starter: e.target.value })} />
        </Field>

        <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
          <legend className="mb-1 text-[0.95rem] font-semibold">Test cases</legend>
          {form.tests.map((t, i) => (
            <div key={t.id} className="rounded-[10px] border border-line p-3">
              <div className="grid gap-2 sm:grid-cols-2">
                <input aria-label={`Test ${i + 1} input`} placeholder="Input" className={`${field} font-mono`} value={t.input} onChange={(e) => patchTest(t.id, { input: e.target.value })} />
                <input aria-label={`Test ${i + 1} expected output`} placeholder="Expected output" className={`${field} font-mono`} value={t.expected} onChange={(e) => patchTest(t.id, { expected: e.target.value })} />
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-[0.92rem]">
                <label className="flex items-center gap-2">
                  Points
                  <input type="number" min={1} aria-label={`Test ${i + 1} points`} className={`${field} !w-20 !py-1.5`} value={t.points} onChange={(e) => patchTest(t.id, { points: Number(e.target.value) })} />
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={t.hidden} onChange={(e) => patchTest(t.id, { hidden: e.target.checked })} />
                  Hidden from students
                </label>
                <button
                  type="button"
                  disabled={form.tests.length === 1}
                  onClick={() => setForm((f) => ({ ...f, tests: f.tests.filter((x) => x.id !== t.id) }))}
                  className="ml-auto cursor-pointer border-0 bg-transparent font-semibold text-coral underline disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Remove test {i + 1}
                </button>
              </div>
            </div>
          ))}
          <button type="button" className={`${btn.ghost} ${smBtn} self-start`} onClick={() => setForm((f) => ({ ...f, tests: [...f.tests, newTest()] }))}>
            Add test case
          </button>
        </fieldset>
      </FormModal>
      {toast}
    </>
  );
}
