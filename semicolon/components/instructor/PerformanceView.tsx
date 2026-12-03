"use client";

import { useState } from "react";
import { BarChart, HBars } from "@/components/admin/charts";
import { Field, Pill, card, td, th } from "@/components/admin/ui";
import { CLASSES, STUDENTS, className } from "@/lib/instructor-data";
import { Select } from "./bits";

export default function PerformanceView() {
  const [classId, setClassId] = useState("all");
  const [studentId, setStudentId] = useState<string | null>(null);

  const students = STUDENTS.filter((s) => classId === "all" || s.classId === classId);
  const student = STUDENTS.find((s) => s.id === studentId) ?? null;

  return (
    <>
      <section className={`${card} mb-6 p-6`} aria-labelledby="cls-title">
        <h2 id="cls-title" className="mb-5 text-xl font-bold">Class performance</h2>
        <HBars items={CLASSES.map((c) => ({ label: `${c.name} (avg score)`, value: c.avgScore }))} suffix="%" max={100} />
        <div className="mt-5">
          <HBars items={CLASSES.map((c) => ({ label: `${c.name} (completion)`, value: c.completion }))} suffix="%" max={100} />
        </div>
      </section>

      <section className={`${card} p-6`} aria-labelledby="stu-title">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <h2 id="stu-title" className="text-xl font-bold">Individual students</h2>
          <div className="w-52">
            <Field id="p-class" label="Class">
              <Select id="p-class" value={classId} onChange={(v) => { setClassId(v); setStudentId(null); }}>
                <option value="all">All classes</option>
                {CLASSES.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </Select>
            </Field>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <caption className="sr-only">Student performance</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className={th}>Student</th>
                <th scope="col" className={th}>Class</th>
                <th scope="col" className={th}>Average</th>
                <th scope="col" className={th}>Submitted</th>
                <th scope="col" className={th}>Flag</th>
                <th scope="col" className={th}><span className="sr-only">Action</span></th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => {
                const last = s.trend[s.trend.length - 1];
                const first = s.trend[0];
                const slipping = last < first - 10 || s.avgScore < 65;
                return (
                  <tr key={s.id} className="border-b border-line last:border-0">
                    <td className={`${td} font-semibold`}>{s.name}</td>
                    <td className={td}>{className(s.classId)}</td>
                    <td className={td}>{s.avgScore}%</td>
                    <td className={td}>{s.submitted}/{s.assigned}</td>
                    <td className={td}>{slipping ? <Pill tone="red">Needs support</Pill> : <Pill tone="green">On track</Pill>}</td>
                    <td className={`${td} text-right`}>
                      <button
                        type="button"
                        onClick={() => setStudentId(s.id === studentId ? null : s.id)}
                        aria-expanded={s.id === studentId}
                        className="cursor-pointer border-0 bg-transparent font-semibold text-cobalt-dark underline underline-offset-4"
                      >
                        {s.id === studentId ? "Hide" : "Details"}
                        <span className="sr-only"> for {s.name}</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {student && (
          <div className="mt-6 rounded-xl bg-paper p-5">
            <h3 className="mb-3 text-lg font-bold">{student.name}: last 6 scores</h3>
            <BarChart
              values={student.trend}
              labels={["1", "2", "3", "4", "5", "6"]}
              ariaLabel={`${student.name}'s last six scores: ${student.trend.join(", ")}`}
            />
          </div>
        )}
      </section>
    </>
  );
}
