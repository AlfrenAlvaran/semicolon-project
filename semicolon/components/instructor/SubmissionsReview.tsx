"use client";

import { useState } from "react";
import { Field, Pill, card, td, th } from "@/components/admin/ui";
import { CLASSES, SUBMISSIONS, className, type Submission } from "@/lib/instructor-data";
import { btn } from "@/lib/ui";
import { FormModal, Select, field, smBtn, useToast } from "./bits";

export default function SubmissionsReview() {
  const [subs, setSubs] = useState<Submission[]>(SUBMISSIONS);
  const [classId, setClassId] = useState("all");
  const [status, setStatus] = useState("all");
  const [current, setCurrent] = useState<Submission | null>(null);
  const [grade, setGrade] = useState("");
  const [feedback, setFeedback] = useState("");
  const { notify, toast } = useToast();

  const shown = subs.filter((s) => (classId === "all" || s.classId === classId) && (status === "all" || s.status === status));
  const gradeNum = Number(grade);
  const valid = grade.trim() !== "" && Number.isFinite(gradeNum) && gradeNum >= 0 && gradeNum <= 100;

  function open(s: Submission) {
    setCurrent(s);
    setGrade(String(s.grade ?? Math.round((s.passed / s.total) * 100)));
    setFeedback(s.feedback ?? "");
  }

  function save() {
    if (!current) return;
    setSubs((l) => l.map((s) => (s.id === current.id ? { ...s, status: "graded", grade: gradeNum, feedback } : s)));
    notify(`Grade and feedback sent to ${current.student}.`);
    setCurrent(null);
  }

  return (
    <>
      <div className="mb-5 flex flex-wrap gap-4">
        <div className="w-52">
          <Field id="f-class" label="Class">
            <Select id="f-class" value={classId} onChange={setClassId}>
              <option value="all">All classes</option>
              {CLASSES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <div className="w-52">
          <Field id="f-status" label="Status">
            <Select id="f-status" value={status} onChange={setStatus}>
              <option value="all">All</option>
              <option value="needs-review">Needs review</option>
              <option value="graded">Graded</option>
            </Select>
          </Field>
        </div>
      </div>

      <div className={`${card} overflow-x-auto`}>
        <table className="w-full border-collapse">
          <caption className="sr-only">Student submissions</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className={th}>Student</th>
              <th scope="col" className={th}>Activity</th>
              <th scope="col" className={th}>Tests passed</th>
              <th scope="col" className={th}>Submitted</th>
              <th scope="col" className={th}>Status</th>
              <th scope="col" className={th}><span className="sr-only">Action</span></th>
            </tr>
          </thead>
          <tbody>
            {shown.length === 0 && (
              <tr>
                <td colSpan={6} className={`${td} text-ink-soft`}>No submissions match these filters.</td>
              </tr>
            )}
            {shown.map((s) => (
              <tr key={s.id} className="border-b border-line last:border-0">
                <td className={td}>
                  <p className="font-semibold">{s.student}</p>
                  <p className="text-[0.85rem] text-ink-soft">{className(s.classId)}</p>
                </td>
                <td className={td}>
                  {s.itemTitle}
                  <p className="text-[0.85rem] text-ink-soft">{s.language}</p>
                </td>
                <td className={td}>{s.passed}/{s.total}</td>
                <td className={td}>{s.submitted}</td>
                <td className={td}>
                  {s.status === "graded" ? <Pill tone="green">Graded {s.grade}%</Pill> : <Pill tone="yellow">Needs review</Pill>}
                </td>
                <td className={`${td} text-right`}>
                  <button type="button" className={`${btn.ghost} ${smBtn}`} onClick={() => open(s)} aria-label={`${s.status === "graded" ? "Edit grade for" : "Review"} ${s.student}`}>
                    {s.status === "graded" ? "Edit" : "Review"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <FormModal open={current !== null} title={current ? `Review ${current.student}` : "Review"} onClose={() => setCurrent(null)} onSubmit={save} disabled={!valid} submitLabel="Save grade">
        {current && (
          <>
            <p className="text-[0.95rem] text-ink-soft">
              {current.itemTitle} · {current.passed} of {current.total} tests passed
            </p>
            <pre className="m-0 max-h-48 overflow-auto rounded-[10px] bg-ink p-3 font-mono text-[0.85rem] text-white" aria-label="Submitted code">
              {current.code}
            </pre>
            <Field id="g-grade" label="Grade (0 to 100)" hint="Starts at the automatic test score. Change it to grade by hand.">
              <input id="g-grade" type="number" min={0} max={100} className={field} value={grade} aria-invalid={!valid} aria-describedby="g-grade-hint" onChange={(e) => setGrade(e.target.value)} />
            </Field>
            <Field id="g-fb" label="Feedback for the student">
              <textarea id="g-fb" rows={4} className={field} value={feedback} onChange={(e) => setFeedback(e.target.value)} />
            </Field>
          </>
        )}
      </FormModal>
      {toast}
    </>
  );
}
