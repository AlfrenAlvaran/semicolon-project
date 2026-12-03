"use client";

import { useState } from "react";
import { Field, Pill, card, td, th } from "@/components/admin/ui";
import { ASSESSMENTS, ASSIGNMENTS, CLASSES, EXERCISES, className, uid, type Assignment } from "@/lib/instructor-data";
import { btn } from "@/lib/ui";
import { Empty, FormModal, Select, field, smBtn, useToast } from "./bits";

const titleOf = (a: Assignment) => (a.kind === "exercise" ? EXERCISES : ASSESSMENTS).find((x) => x.id === a.itemId)?.title ?? "Removed item";

export default function AssignmentsManager() {
  const [items, setItems] = useState<Assignment[]>(ASSIGNMENTS);
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<Assignment["kind"]>("exercise");
  const [itemId, setItemId] = useState(EXERCISES[0].id);
  const [classId, setClassId] = useState(CLASSES[0].id);
  const [due, setDue] = useState("");
  const { notify, toast } = useToast();

  const pool = kind === "exercise" ? EXERCISES : ASSESSMENTS.filter((a) => a.status === "published");
  const duplicate = items.some((a) => a.kind === kind && a.itemId === itemId && a.classId === classId);
  const valid = due !== "" && pool.some((p) => p.id === itemId) && !duplicate;

  function changeKind(k: Assignment["kind"]) {
    setKind(k);
    const list = k === "exercise" ? EXERCISES : ASSESSMENTS.filter((a) => a.status === "published");
    setItemId(list[0]?.id ?? "");
  }

  function save() {
    setItems((l) => [...l, { id: uid("as"), kind, itemId, classId, due }]);
    notify(`Assigned to ${className(classId)}.`);
    setOpen(false);
  }

  const sorted = [...items].sort((a, b) => a.due.localeCompare(b.due));

  return (
    <>
      <div className="mb-5">
        <button
          type="button"
          className={btn.solid}
          onClick={() => {
            setDue("");
            setOpen(true);
          }}
        >
          New assignment
        </button>
      </div>

      {sorted.length === 0 ? (
        <Empty>No assignments yet.</Empty>
      ) : (
        <div className={`${card} overflow-x-auto`}>
          <table className="w-full border-collapse">
            <caption className="sr-only">Assignments by due date</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className={th}>Activity</th>
                <th scope="col" className={th}>Type</th>
                <th scope="col" className={th}>Class</th>
                <th scope="col" className={th}>Due</th>
                <th scope="col" className={th}><span className="sr-only">Action</span></th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((a) => (
                <tr key={a.id} className="border-b border-line last:border-0">
                  <td className={`${td} font-semibold`}>{titleOf(a)}</td>
                  <td className={td}><Pill tone="blue">{a.kind === "exercise" ? "Exercise" : "Assessment"}</Pill></td>
                  <td className={td}>{className(a.classId)}</td>
                  <td className={td}>{a.due}</td>
                  <td className={`${td} text-right`}>
                    <button
                      type="button"
                      className={`${btn.ghost} ${smBtn}`}
                      onClick={() => {
                        setItems((l) => l.filter((x) => x.id !== a.id));
                        notify("Assignment removed.");
                      }}
                      aria-label={`Remove ${titleOf(a)} from ${className(a.classId)}`}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <FormModal open={open} title="Assign to a class" onClose={() => setOpen(false)} onSubmit={save} disabled={!valid} submitLabel="Assign">
        <Field id="n-kind" label="Type">
          <Select id="n-kind" value={kind} onChange={(v) => changeKind(v as Assignment["kind"])}>
            <option value="exercise">Exercise</option>
            <option value="assessment">Assessment (published only)</option>
          </Select>
        </Field>
        <Field id="n-item" label="Activity">
          <Select id="n-item" value={itemId} onChange={setItemId}>
            {pool.length === 0 && <option value="">Nothing available</option>}
            {pool.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </Select>
        </Field>
        <Field id="n-class" label="Class">
          <Select id="n-class" value={classId} onChange={setClassId}>
            {CLASSES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field id="n-due" label="Due date" hint={duplicate ? "This is already assigned to that class." : undefined}>
          <input id="n-due" type="date" className={field} value={due} onChange={(e) => setDue(e.target.value)} />
        </Field>
      </FormModal>
      {toast}
    </>
  );
}
