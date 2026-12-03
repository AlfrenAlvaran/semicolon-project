"use client";

import { useState } from "react";
import { Field, Pill, card } from "@/components/admin/ui";
import { COURSES, LANGUAGES, LESSONS, EXERCISES, CLASSES, uid, type Course } from "@/lib/instructor-data";
import { btn } from "@/lib/ui";
import { Empty, FormModal, Select, field, smBtn, useToast } from "./bits";

const blank = { title: "", language: LANGUAGES[0] as string, description: "" };

export default function CoursesManager() {
  const [courses, setCourses] = useState<Course[]>(COURSES);
  const [editing, setEditing] = useState<Course | "new" | null>(null);
  const [form, setForm] = useState(blank);
  const { notify, toast } = useToast();

  function openForm(c: Course | "new") {
    setEditing(c);
    setForm(c === "new" ? blank : { title: c.title, language: c.language, description: c.description });
  }

  function save() {
    if (editing === "new") {
      setCourses((l) => [...l, { id: uid("co"), status: "draft", ...form }]);
      notify("Course created as a draft.");
    } else if (editing) {
      setCourses((l) => l.map((c) => (c.id === editing.id ? { ...c, ...form } : c)));
      notify("Course updated.");
    }
    setEditing(null);
  }

  function toggle(c: Course) {
    const status = c.status === "published" ? "draft" : "published";
    setCourses((l) => l.map((x) => (x.id === c.id ? { ...x, status } : x)));
    notify(status === "published" ? `"${c.title}" is now published.` : `"${c.title}" moved back to draft.`);
  }

  function remove(c: Course) {
    if (!window.confirm(`Delete "${c.title}"? Its lessons and exercises stay but lose their course.`)) return;
    setCourses((l) => l.filter((x) => x.id !== c.id));
    notify(`Deleted "${c.title}".`);
  }

  return (
    <>
      <div className="mb-5">
        <button type="button" className={btn.solid} onClick={() => openForm("new")}>
          New course
        </button>
      </div>

      {courses.length === 0 ? (
        <Empty>No courses yet. Create your first one.</Empty>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {courses.map((c) => (
            <article key={c.id} className={`${card} flex flex-col gap-3 p-5`}>
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-xl font-bold">{c.title}</h2>
                <Pill tone={c.status === "published" ? "green" : "gray"}>{c.status === "published" ? "Published" : "Draft"}</Pill>
              </div>
              <p className="text-ink-soft">{c.description}</p>
              <p className="text-[0.88rem] text-ink-soft">
                {c.language} · {LESSONS.filter((l) => l.courseId === c.id).length} lessons ·{" "}
                {EXERCISES.filter((e) => e.courseId === c.id).length} exercises ·{" "}
                {CLASSES.filter((k) => k.courseId === c.id).length} classes
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                <button type="button" className={`${btn.ghost} ${smBtn}`} onClick={() => openForm(c)} aria-label={`Edit ${c.title}`}>
                  Edit
                </button>
                <button type="button" className={`${btn.ghost} ${smBtn}`} onClick={() => toggle(c)} aria-label={`${c.status === "published" ? "Unpublish" : "Publish"} ${c.title}`}>
                  {c.status === "published" ? "Unpublish" : "Publish"}
                </button>
                <button type="button" className={`${btn.ghost} ${smBtn} !text-coral`} onClick={() => remove(c)} aria-label={`Delete ${c.title}`}>
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <FormModal
        open={editing !== null}
        title={editing === "new" ? "New course" : "Edit course"}
        onClose={() => setEditing(null)}
        onSubmit={save}
        disabled={!form.title.trim()}
      >
        <Field id="c-title" label="Title">
          <input id="c-title" className={field} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </Field>
        <Field id="c-lang" label="Main language">
          <Select id="c-lang" value={form.language} onChange={(v) => setForm({ ...form, language: v })}>
            {LANGUAGES.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </Select>
        </Field>
        <Field id="c-desc" label="Description">
          <textarea id="c-desc" rows={3} className={field} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </Field>
      </FormModal>
      {toast}
    </>
  );
}
