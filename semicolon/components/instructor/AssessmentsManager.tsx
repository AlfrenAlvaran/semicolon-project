"use client";

import { useState } from "react";
import { Field, Pill, card } from "@/components/admin/ui";
import { ASSESSMENTS, COURSES, EXERCISES, courseTitle, uid, type Assessment, type Question } from "@/lib/instructor-data";
import { btn } from "@/lib/ui";
import { Empty, FormModal, Select, field, smBtn, useToast } from "./bits";

const blankQ = () => ({ prompt: "", options: ["", "", "", ""], correct: 0 });

export default function AssessmentsManager() {
  const [items, setItems] = useState<Assessment[]>(ASSESSMENTS);
  const [editing, setEditing] = useState<Assessment | "new" | null>(null);
  const [form, setForm] = useState({ title: "", courseId: COURSES[0].id, kind: "quiz" as Assessment["kind"], minutes: "20", passMark: "60" });
  const [exerciseIds, setExerciseIds] = useState<string[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [q, setQ] = useState(blankQ());
  const { notify, toast } = useToast();

  const minutes = Number(form.minutes);
  const pass = Number(form.passMark);
  const content = form.kind === "quiz" ? questions.length > 0 : exerciseIds.length > 0;
  const valid = form.title.trim() !== "" && minutes > 0 && pass >= 0 && pass <= 100 && content;
  const qValid = q.prompt.trim() !== "" && q.options.every((o) => o.trim() !== "");

  function openForm(a: Assessment | "new") {
    setEditing(a);
    setQ(blankQ());
    if (a === "new") {
      setForm({ title: "", courseId: COURSES[0].id, kind: "quiz", minutes: "20", passMark: "60" });
      setExerciseIds([]);
      setQuestions([]);
    } else {
      setForm({ title: a.title, courseId: a.courseId, kind: a.kind, minutes: String(a.minutes), passMark: String(a.passMark) });
      setExerciseIds(a.exerciseIds);
      setQuestions(a.questions);
    }
  }

  function save() {
    const data = {
      title: form.title.trim(),
      courseId: form.courseId,
      kind: form.kind,
      minutes,
      passMark: pass,
      exerciseIds: form.kind === "coding" ? exerciseIds : [],
      questions: form.kind === "quiz" ? questions : [],
    };
    if (editing === "new") {
      setItems((l) => [...l, { id: uid("a"), status: "draft", ...data }]);
      notify("Saved as a draft.");
    } else if (editing) {
      setItems((l) => l.map((x) => (x.id === editing.id ? { ...x, ...data } : x)));
      notify("Assessment updated.");
    }
    setEditing(null);
  }

  function toggle(a: Assessment) {
    const status = a.status === "published" ? "draft" : "published";
    setItems((l) => l.map((x) => (x.id === a.id ? { ...x, status } : x)));
    notify(status === "published" ? "Published." : "Moved back to draft.");
  }

  function remove(a: Assessment) {
    if (!window.confirm(`Delete "${a.title}"?`)) return;
    setItems((l) => l.filter((x) => x.id !== a.id));
    notify("Deleted.");
  }

  const courseExercises = EXERCISES.filter((e) => e.courseId === form.courseId);

  return (
    <>
      <div className="mb-5">
        <button type="button" className={btn.solid} onClick={() => openForm("new")}>
          New quiz or assessment
        </button>
      </div>

      {items.length === 0 ? (
        <Empty>Nothing here yet.</Empty>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((a) => (
            <article key={a.id} className={`${card} flex flex-col gap-3 p-5`}>
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-xl font-bold">{a.title}</h2>
                <Pill tone={a.status === "published" ? "green" : "gray"}>{a.status === "published" ? "Published" : "Draft"}</Pill>
              </div>
              <p className="text-[0.9rem] text-ink-soft">
                {a.kind === "quiz" ? `Quiz · ${a.questions.length} questions` : `Coding assessment · ${a.exerciseIds.length} exercises`} · {a.minutes} min ·
                pass at {a.passMark}% · {courseTitle(a.courseId)}
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                <button type="button" className={`${btn.ghost} ${smBtn}`} onClick={() => openForm(a)} aria-label={`Edit ${a.title}`}>
                  Edit
                </button>
                <button type="button" className={`${btn.ghost} ${smBtn}`} onClick={() => toggle(a)} aria-label={`${a.status === "published" ? "Unpublish" : "Publish"} ${a.title}`}>
                  {a.status === "published" ? "Unpublish" : "Publish"}
                </button>
                <button type="button" className={`${btn.ghost} ${smBtn} !text-coral`} onClick={() => remove(a)} aria-label={`Delete ${a.title}`}>
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <FormModal open={editing !== null} title={editing === "new" ? "New quiz or assessment" : "Edit"} onClose={() => setEditing(null)} onSubmit={save} disabled={!valid}>
        <Field id="a-title" label="Title">
          <input id="a-title" className={field} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="a-kind" label="Type">
            <Select id="a-kind" value={form.kind} onChange={(v) => setForm({ ...form, kind: v as Assessment["kind"] })}>
              <option value="quiz">Quiz (questions)</option>
              <option value="coding">Coding assessment</option>
            </Select>
          </Field>
          <Field id="a-course" label="Course">
            <Select
              id="a-course"
              value={form.courseId}
              onChange={(v) => {
                setForm({ ...form, courseId: v });
                setExerciseIds([]);
              }}
            >
              {COURSES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </Select>
          </Field>
          <Field id="a-min" label="Time limit (minutes)">
            <input id="a-min" type="number" min={1} className={field} value={form.minutes} onChange={(e) => setForm({ ...form, minutes: e.target.value })} />
          </Field>
          <Field id="a-pass" label="Pass mark (%)">
            <input id="a-pass" type="number" min={0} max={100} className={field} value={form.passMark} onChange={(e) => setForm({ ...form, passMark: e.target.value })} />
          </Field>
        </div>

        {form.kind === "coding" ? (
          <fieldset className="m-0 border-0 p-0">
            <legend className="mb-2 text-[0.95rem] font-semibold">Exercises in this assessment</legend>
            {courseExercises.length === 0 ? (
              <p className="text-ink-soft">This course has no exercises yet. Create one first.</p>
            ) : (
              courseExercises.map((e) => (
                <label key={e.id} className="flex items-center gap-2 py-1">
                  <input
                    type="checkbox"
                    checked={exerciseIds.includes(e.id)}
                    onChange={(ev) => setExerciseIds((ids) => (ev.target.checked ? [...ids, e.id] : ids.filter((i) => i !== e.id)))}
                  />
                  {e.title}
                </label>
              ))
            )}
          </fieldset>
        ) : (
          <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
            <legend className="mb-1 text-[0.95rem] font-semibold">Questions ({questions.length})</legend>
            {questions.map((qq, i) => (
              <div key={qq.id} className="flex items-start justify-between gap-3 rounded-[10px] border border-line p-3 text-[0.92rem]">
                <div>
                  <p className="font-semibold">
                    {i + 1}. {qq.prompt}
                  </p>
                  <p className="text-ink-soft">Correct: {qq.options[qq.correct]}</p>
                </div>
                <button type="button" className="cursor-pointer border-0 bg-transparent font-semibold text-coral underline" onClick={() => setQuestions((l) => l.filter((x) => x.id !== qq.id))} aria-label={`Remove question ${i + 1}`}>
                  Remove
                </button>
              </div>
            ))}
            <div className="flex flex-col gap-2 rounded-[10px] bg-paper p-3">
              <input aria-label="New question" placeholder="Question" className={field} value={q.prompt} onChange={(e) => setQ({ ...q, prompt: e.target.value })} />
              {q.options.map((o, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input type="radio" name="correct" checked={q.correct === i} onChange={() => setQ({ ...q, correct: i })} aria-label={`Option ${i + 1} is correct`} />
                  <input
                    aria-label={`Option ${i + 1}`}
                    placeholder={`Option ${i + 1}`}
                    className={field}
                    value={o}
                    onChange={(e) => setQ({ ...q, options: q.options.map((x, j) => (j === i ? e.target.value : x)) })}
                  />
                </div>
              ))}
              <p className="text-sm text-ink-soft">Select the radio button next to the correct answer.</p>
              <button
                type="button"
                disabled={!qValid}
                className={`${btn.ghost} ${smBtn} self-start`}
                onClick={() => {
                  setQuestions((l) => [...l, { id: uid("q"), ...q }]);
                  setQ(blankQ());
                }}
              >
                Add question
              </button>
            </div>
          </fieldset>
        )}
      </FormModal>
      {toast}
    </>
  );
}
