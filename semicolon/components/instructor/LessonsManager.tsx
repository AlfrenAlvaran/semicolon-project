"use client";

import { useState } from "react";
import { Field, Pill, card } from "@/components/admin/ui";
import { COURSES, LESSONS, courseTitle, uid, type Lesson } from "@/lib/instructor-data";
import { btn } from "@/lib/ui";
import { Empty, FormModal, Select, field, smBtn, useToast } from "./bits";

export default function LessonsManager() {
  const [lessons, setLessons] = useState<Lesson[]>(LESSONS);
  const [courseId, setCourseId] = useState(COURSES[0].id);
  const [editing, setEditing] = useState<Lesson | "new" | null>(null);
  const [form, setForm] = useState({ title: "", minutes: "15", body: "" });
  const { notify, toast } = useToast();

  const shown = lessons.filter((l) => l.courseId === courseId);
  const minutes = Number(form.minutes);
  const valid = form.title.trim() !== "" && Number.isFinite(minutes) && minutes > 0;

  function openForm(l: Lesson | "new") {
    setEditing(l);
    setForm(l === "new" ? { title: "", minutes: "15", body: "" } : { title: l.title, minutes: String(l.minutes), body: l.body });
  }

  function save() {
    const data = { title: form.title.trim(), minutes, body: form.body };
    if (editing === "new") {
      setLessons((l) => [...l, { id: uid("l"), courseId, status: "draft", ...data }]);
      notify("Lesson saved as a draft.");
    } else if (editing) {
      setLessons((l) => l.map((x) => (x.id === editing.id ? { ...x, ...data } : x)));
      notify("Lesson updated.");
    }
    setEditing(null);
  }

  function toggle(l: Lesson) {
    const status = l.status === "published" ? "draft" : "published";
    setLessons((all) => all.map((x) => (x.id === l.id ? { ...x, status } : x)));
    notify(status === "published" ? "Lesson published to students." : "Lesson hidden from students.");
  }

  function move(l: Lesson, dir: -1 | 1) {
    setLessons((all) => {
      const ids = all.filter((x) => x.courseId === courseId).map((x) => x.id);
      const i = ids.indexOf(l.id);
      const j = i + dir;
      if (j < 0 || j >= ids.length) return all;
      const next = [...all];
      const a = next.findIndex((x) => x.id === ids[i]);
      const b = next.findIndex((x) => x.id === ids[j]);
      [next[a], next[b]] = [next[b], next[a]];
      return next;
    });
  }

  function remove(l: Lesson) {
    if (!window.confirm(`Delete "${l.title}"?`)) return;
    setLessons((all) => all.filter((x) => x.id !== l.id));
    notify("Lesson deleted.");
  }

  return (
    <>
      <div className="mb-5 flex flex-wrap items-end gap-3">
        <div className="w-full max-w-xs">
          <Field id="l-course" label="Course">
            <Select id="l-course" value={courseId} onChange={setCourseId}>
              {COURSES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <button type="button" className={btn.solid} onClick={() => openForm("new")}>
          New lesson
        </button>
      </div>

      {shown.length === 0 ? (
        <Empty>No lessons in {courseTitle(courseId)} yet.</Empty>
      ) : (
        <ol className="m-0 flex list-none flex-col gap-3 p-0">
          {shown.map((l, i) => (
            <li key={l.id} className={`${card} flex flex-wrap items-center gap-4 p-4`}>
              <span className="grid size-9 flex-none place-items-center rounded-lg bg-paper-2 font-mono font-semibold" aria-hidden="true">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-bold">{l.title}</p>
                <p className="truncate text-[0.9rem] text-ink-soft">
                  {l.minutes} min · {l.body}
                </p>
              </div>
              <Pill tone={l.status === "published" ? "green" : "gray"}>{l.status === "published" ? "Published" : "Draft"}</Pill>
              <div className="flex flex-wrap gap-2">
                <button type="button" className={`${btn.ghost} ${smBtn}`} disabled={i === 0} onClick={() => move(l, -1)} aria-label={`Move ${l.title} up`}>
                  Up
                </button>
                <button type="button" className={`${btn.ghost} ${smBtn}`} disabled={i === shown.length - 1} onClick={() => move(l, 1)} aria-label={`Move ${l.title} down`}>
                  Down
                </button>
                <button type="button" className={`${btn.ghost} ${smBtn}`} onClick={() => openForm(l)} aria-label={`Edit ${l.title}`}>
                  Edit
                </button>
                <button type="button" className={`${btn.ghost} ${smBtn}`} onClick={() => toggle(l)} aria-label={`${l.status === "published" ? "Unpublish" : "Publish"} ${l.title}`}>
                  {l.status === "published" ? "Unpublish" : "Publish"}
                </button>
                <button type="button" className={`${btn.ghost} ${smBtn} !text-coral`} onClick={() => remove(l)} aria-label={`Delete ${l.title}`}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ol>
      )}

      <FormModal open={editing !== null} title={editing === "new" ? "New lesson" : "Edit lesson"} onClose={() => setEditing(null)} onSubmit={save} disabled={!valid}>
        <Field id="ls-title" label="Title">
          <input id="ls-title" className={field} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </Field>
        <Field id="ls-min" label="Reading time (minutes)">
          <input id="ls-min" type="number" min={1} className={field} value={form.minutes} onChange={(e) => setForm({ ...form, minutes: e.target.value })} />
        </Field>
        <Field id="ls-body" label="Lesson content" hint="Plain text for now. Add worked examples here.">
          <textarea id="ls-body" rows={6} className={field} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
        </Field>
      </FormModal>
      {toast}
    </>
  );
}
