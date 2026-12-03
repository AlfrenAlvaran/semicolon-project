"use client";

import { useState } from "react";
import { Field, Pill, card } from "@/components/admin/ui";
import { CLASSES, COURSES, STUDENTS, courseTitle, uid, type ClassInfo } from "@/lib/instructor-data";
import { btn } from "@/lib/ui";
import { Empty, FormModal, Select, field, smBtn, useToast } from "./bits";

type Member = { id: string; name: string; email: string; classId: string };
type Cls = ClassInfo & { archived?: boolean };

const slug = (n: string) => n.toLowerCase().replace(/[^a-z]+/g, ".").replace(/^\.|\.$/g, "");
const initialMembers: Member[] = STUDENTS.map((s) => ({
  id: s.id,
  name: s.name,
  email: `${slug(s.name)}@student.riverside.edu`,
  classId: s.classId,
}));
const makeCode = () => `${"ABCDEFGHJKLMNPQRSTUVWXYZ".charAt(Math.floor(Math.random() * 24))}${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

export default function ClassesManager() {
  const [classes, setClasses] = useState<Cls[]>(CLASSES);
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [editing, setEditing] = useState<Cls | "new" | null>(null);
  const [form, setForm] = useState({ name: "", courseId: COURSES[0].id });
  const [rosterId, setRosterId] = useState<string | null>(null);
  const [add, setAdd] = useState({ name: "", email: "" });
  const [showArchived, setShowArchived] = useState(false);
  const { notify, toast } = useToast();

  const shown = classes.filter((c) => !!c.archived === showArchived);
  const roster = members.filter((m) => m.classId === rosterId);
  const rosterClass = classes.find((c) => c.id === rosterId) ?? null;
  const countOf = (c: Cls) => Math.max(c.students, members.filter((m) => m.classId === c.id).length);
  const dupEmail = roster.some((m) => m.email.toLowerCase() === add.email.trim().toLowerCase());
  const addValid = add.name.trim() !== "" && emailOk(add.email.trim()) && !dupEmail;

  function openForm(c: Cls | "new") {
    setEditing(c);
    setForm(c === "new" ? { name: "", courseId: COURSES[0].id } : { name: c.name, courseId: c.courseId });
  }

  function save() {
    const name = form.name.trim();
    if (editing === "new") {
      setClasses((l) => [...l, { id: uid("c"), code: makeCode(), students: 0, avgScore: 0, completion: 0, name, courseId: form.courseId }]);
      notify(`Class "${name}" created.`);
    } else if (editing) {
      setClasses((l) => l.map((c) => (c.id === editing.id ? { ...c, name, courseId: form.courseId } : c)));
      notify("Class updated.");
    }
    setEditing(null);
  }

  function newCode(c: Cls) {
    setClasses((l) => l.map((x) => (x.id === c.id ? { ...x, code: makeCode() } : x)));
    notify("New join code created. The old one no longer works.");
  }

  function archive(c: Cls) {
    setClasses((l) => l.map((x) => (x.id === c.id ? { ...x, archived: !x.archived } : x)));
    if (rosterId === c.id) setRosterId(null);
    notify(c.archived ? `"${c.name}" restored.` : `"${c.name}" archived.`);
  }

  function addMember() {
    if (!rosterClass || !addValid) return;
    setMembers((l) => [...l, { id: uid("m"), name: add.name.trim(), email: add.email.trim(), classId: rosterClass.id }]);
    setAdd({ name: "", email: "" });
    notify("Student added.");
  }

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-4">
        <button type="button" className={btn.solid} onClick={() => openForm("new")}>
          New class
        </button>
        <label className="flex items-center gap-2 text-[0.95rem] font-semibold">
          <input type="checkbox" checked={showArchived} onChange={(e) => setShowArchived(e.target.checked)} />
          Show archived classes
        </label>
      </div>

      {shown.length === 0 ? (
        <Empty>{showArchived ? "No archived classes." : "No classes yet. Create one to get started."}</Empty>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {shown.map((c) => (
            <article key={c.id} className={`${card} flex flex-col gap-3 p-5`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold">{c.name}</h2>
                  <p className="text-[0.9rem] text-ink-soft">{courseTitle(c.courseId)}</p>
                </div>
                <Pill tone={c.archived ? "gray" : "green"}>{c.archived ? "Archived" : "Active"}</Pill>
              </div>
              <p className="text-[0.92rem]">
                {countOf(c)} students · Join code{" "}
                <span className="rounded bg-paper-2 px-2 py-0.5 font-mono font-semibold">{c.code}</span>
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {!c.archived && (
                  <>
                    <button type="button" className={`${btn.solid} ${smBtn}`} onClick={() => setRosterId(c.id === rosterId ? null : c.id)} aria-expanded={c.id === rosterId} aria-label={`Students in ${c.name}`}>
                      Students
                    </button>
                    <button type="button" className={`${btn.ghost} ${smBtn}`} onClick={() => openForm(c)} aria-label={`Edit ${c.name}`}>
                      Edit
                    </button>
                    <button type="button" className={`${btn.ghost} ${smBtn}`} onClick={() => newCode(c)} aria-label={`New join code for ${c.name}`}>
                      New code
                    </button>
                  </>
                )}
                <button type="button" className={`${btn.ghost} ${smBtn}`} onClick={() => archive(c)} aria-label={`${c.archived ? "Restore" : "Archive"} ${c.name}`}>
                  {c.archived ? "Restore" : "Archive"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {rosterClass && (
        <section className={`${card} mt-6 p-6`} aria-labelledby="roster-title">
          <h2 id="roster-title" className="mb-4 text-xl font-bold">
            Students in {rosterClass.name}
          </h2>
          {roster.length === 0 ? (
            <p className="mb-4 text-ink-soft">No students listed yet. Add one below or share the join code.</p>
          ) : (
            <ul className="m-0 mb-4 list-none p-0">
              {roster.map((m) => (
                <li key={m.id} className="flex items-center justify-between gap-3 border-t border-line py-2.5">
                  <div className="min-w-0">
                    <p className="font-semibold">{m.name}</p>
                    <p className="truncate text-[0.88rem] text-ink-soft">{m.email}</p>
                  </div>
                  <button
                    type="button"
                    className="cursor-pointer border-0 bg-transparent font-semibold text-coral underline underline-offset-4"
                    onClick={() => {
                      setMembers((l) => l.filter((x) => x.id !== m.id));
                      notify(`${m.name} removed from the class.`);
                    }}
                    aria-label={`Remove ${m.name} from ${rosterClass.name}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addMember();
            }}
            className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
          >
            <Field id="m-name" label="Student name">
              <input id="m-name" className={field} value={add.name} onChange={(e) => setAdd({ ...add, name: e.target.value })} />
            </Field>
            <Field id="m-email" label="Student email" hint={dupEmail ? "Already in this class." : undefined}>
              <input id="m-email" type="email" className={field} value={add.email} onChange={(e) => setAdd({ ...add, email: e.target.value })} aria-invalid={dupEmail} />
            </Field>
            <button type="submit" disabled={!addValid} className={btn.solid}>
              Add student
            </button>
          </form>
        </section>
      )}

      <FormModal open={editing !== null} title={editing === "new" ? "New class" : "Edit class"} onClose={() => setEditing(null)} onSubmit={save} disabled={!form.name.trim()}>
        <Field id="k-name" label="Class name">
          <input id="k-name" className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </Field>
        <Field id="k-course" label="Course">
          <Select id="k-course" value={form.courseId} onChange={(v) => setForm({ ...form, courseId: v })}>
            {COURSES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </Select>
        </Field>
      </FormModal>
      {toast}
    </>
  );
}