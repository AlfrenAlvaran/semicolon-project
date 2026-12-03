"use client";

import { useCallback, useState } from "react";
import { PageHeader, Pill, Toast, btnSm, card } from "./ui";
import { REGISTRATIONS, type Registration } from "@/lib/admin-data";
import { btn, input } from "@/lib/ui";

type Filter = "all" | "student" | "instructor";
type Decision = { reg: Registration; result: "approved" | "rejected"; reason?: string };
type ToastState = { message: string; undo?: () => void } | null;

export default function RegistrationsQueue() {
  const [pending, setPending] = useState<Registration[]>(REGISTRATIONS);
  const [reviewed, setReviewed] = useState<Decision[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [rejecting, setRejecting] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [toast, setToast] = useState<ToastState>(null);
  const closeToast = useCallback(() => setToast(null), []);

  const visible = pending.filter((r) => filter === "all" || r.role === filter);
  const count = (f: Filter) => (f === "all" ? pending.length : pending.filter((r) => r.role === f).length);

  function decide(reg: Registration, result: Decision["result"], why?: string) {
    const index = pending.findIndex((r) => r.id === reg.id);
    setPending((prev) => prev.filter((r) => r.id !== reg.id));
    setReviewed((prev) => [{ reg, result, reason: why }, ...prev]);
    setRejecting(null);
    setReason("");
    setToast({
      message: result === "approved" ? `Approved ${reg.name}. They can sign in now.` : `Rejected ${reg.name}.`,
      undo: () => {
        setReviewed((prev) => prev.filter((d) => d.reg.id !== reg.id));
        setPending((prev) => {
          const next = [...prev];
          next.splice(Math.min(index, next.length), 0, reg);
          return next;
        });
      },
    });
  }

  return (
    <>
      <PageHeader
        title="Registrations"
        description="Review new instructor and student sign-ups. Approved people can sign in right away."
      />

      <div role="group" aria-label="Filter by role" className="mb-5 flex flex-wrap gap-2">
        {(
          [
            ["all", "All"],
            ["instructor", "Instructors"],
            ["student", "Students"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
            className="cursor-pointer rounded-full border-2 border-line bg-transparent px-4 py-1.5 text-[0.92rem] font-semibold text-ink hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
          >
            {label} ({count(id)})
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className={`${card} px-6 py-12 text-center`}>
          <p className="text-lg font-semibold">Nothing waiting for review</p>
          <p className="mt-1 text-ink-soft">New sign-ups will appear here as soon as people register.</p>
        </div>
      ) : (
        <ul className="m-0 flex list-none flex-col gap-4 p-0">
          {visible.map((r) => (
            <li key={r.id} className={`${card} p-5`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="text-lg font-bold">{r.name}</h2>
                    <Pill tone={r.role === "instructor" ? "blue" : "gray"}>
                      {r.role === "instructor" ? "Instructor" : "Student"}
                    </Pill>
                  </div>
                  <p className="mt-1 text-[0.95rem] text-ink-soft">{r.email}</p>
                  <p className="text-[0.95rem] text-ink-soft">
                    {r.institution} · {r.submittedAt}
                  </p>
                  {r.note && <p className="mt-2 text-[0.95rem]">{r.note}</p>}
                </div>

                {rejecting !== r.id && (
                  <div className="flex gap-2.5">
                    <button type="button" className={`${btn.ghost} ${btnSm}`} onClick={() => setRejecting(r.id)} aria-label={`Reject ${r.name}`}>
                      Reject
                    </button>
                    <button type="button" className={`${btn.solid} ${btnSm}`} onClick={() => decide(r, "approved")} aria-label={`Approve ${r.name}`}>
                      Approve
                    </button>
                  </div>
                )}
              </div>

              {rejecting === r.id && (
                <div className="mt-4 border-t border-line pt-4">
                  <label htmlFor={`reason-${r.id}`} className="text-[0.95rem] font-semibold">
                    Reason (sent to {r.name.split(" ")[0]})
                  </label>
                  <textarea
                    id={`reason-${r.id}`}
                    rows={3}
                    className={`${input} mt-1.5`}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="For example: we couldn't match this email to a school account."
                  />
                  <div className="mt-3 flex gap-2.5">
                    <button
                      type="button"
                      className={`${btn.solid} ${btnSm} !bg-coral hover:!bg-[#b93a32]`}
                      onClick={() => decide(r, "rejected", reason.trim() || undefined)}
                    >
                      Reject registration
                    </button>
                    <button
                      type="button"
                      className={`${btn.ghost} ${btnSm}`}
                      onClick={() => {
                        setRejecting(null);
                        setReason("");
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      {reviewed.length > 0 && (
        <section className="mt-10" aria-labelledby="reviewed-title">
          <h2 id="reviewed-title" className="mb-3 text-xl font-bold">
            Reviewed in this session
          </h2>
          <ul className="m-0 list-none p-0">
            {reviewed.map((d) => (
              <li key={d.reg.id} className="flex flex-wrap items-center justify-between gap-3 border-t border-line py-3">
                <span>
                  <span className="font-semibold">{d.reg.name}</span>{" "}
                  <span className="text-ink-soft">({d.reg.role})</span>
                  {d.reason && <span className="block text-[0.88rem] text-ink-soft">Reason: {d.reason}</span>}
                </span>
                <Pill tone={d.result === "approved" ? "green" : "red"}>
                  {d.result === "approved" ? "Approved" : "Rejected"}
                </Pill>
              </li>
            ))}
          </ul>
        </section>
      )}

      {toast && <Toast message={toast.message} onUndo={toast.undo} onClose={closeToast} />}
    </>
  );
}
