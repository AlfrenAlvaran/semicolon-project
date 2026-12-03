"use client";

import { useMemo, useState } from "react";
import { PageHeader, Pill, card, td, th } from "./ui";
import { ACTIVITY, KIND_LABEL, type ActivityKind, type Severity } from "@/lib/admin-data";
import { btn, input } from "@/lib/ui";

const KINDS = Object.keys(KIND_LABEL) as ActivityKind[];

const SEVERITY: Record<Severity, { label: string; tone: "gray" | "yellow" | "red" }> = {
  info: { label: "Info", tone: "gray" },
  warning: { label: "Warning", tone: "yellow" },
  error: { label: "Error", tone: "red" },
};

export default function ActivityLog() {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<"all" | ActivityKind>("all");
  const [severity, setSeverity] = useState<"all" | Severity>("all");

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return ACTIVITY.filter(
      (a) =>
        (kind === "all" || a.kind === kind) &&
        (severity === "all" || a.severity === severity) &&
        (!needle || `${a.actor} ${a.action} ${a.target}`.toLowerCase().includes(needle)),
    );
  }, [q, kind, severity]);

  function exportCsv() {
    const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;
    const lines = [
      "Time,Who,What happened,Where,Type,Severity",
      ...rows.map((a) =>
        [a.time, a.actor, a.action, a.target, KIND_LABEL[a.kind], SEVERITY[a.severity].label].map(esc).join(","),
      ),
    ];
    const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "activity-log.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <PageHeader
        title="Activity log"
        description="Everything that happened on the platform: sign-ins, account changes, course updates and system events."
        actions={
          <button type="button" className={btn.ghost} onClick={exportCsv} disabled={rows.length === 0}>
            Export CSV
          </button>
        }
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_180px_170px]">
        <div>
          <label htmlFor="act-search" className="sr-only">
            Search the log
          </label>
          <input
            id="act-search"
            type="search"
            placeholder="Search by person, action or item"
            className={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="act-kind" className="sr-only">
            Filter by type
          </label>
          <select id="act-kind" className={input} value={kind} onChange={(e) => setKind(e.target.value as typeof kind)}>
            <option value="all">All types</option>
            {KINDS.map((k) => (
              <option key={k} value={k}>
                {KIND_LABEL[k]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="act-sev" className="sr-only">
            Filter by severity
          </label>
          <select
            id="act-sev"
            className={input}
            value={severity}
            onChange={(e) => setSeverity(e.target.value as typeof severity)}
          >
            <option value="all">All severities</option>
            <option value="info">Info</option>
            <option value="warning">Warnings</option>
            <option value="error">Errors</option>
          </select>
        </div>
      </div>

      <p className="mb-3 text-[0.92rem] text-ink-soft" aria-live="polite">
        Showing {rows.length} of {ACTIVITY.length} events
      </p>

      <div className={`${card} overflow-x-auto`}>
        <table className="w-full min-w-[760px] border-collapse">
          <caption className="sr-only">Platform activity, newest first</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className={th}>
                Time
              </th>
              <th scope="col" className={th}>
                Who
              </th>
              <th scope="col" className={th}>
                What happened
              </th>
              <th scope="col" className={th}>
                Type
              </th>
              <th scope="col" className={th}>
                Severity
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.id} className="border-b border-line last:border-0">
                <td className={`${td} whitespace-nowrap font-mono text-[0.85rem] text-ink-soft`}>{a.time}</td>
                <td className={`${td} font-semibold`}>{a.actor}</td>
                <td className={td}>
                  {a.action}
                  <span className="block text-[0.88rem] text-ink-soft">{a.target}</span>
                </td>
                <td className={td}>{KIND_LABEL[a.kind]}</td>
                <td className={td}>
                  <Pill tone={SEVERITY[a.severity].tone}>{SEVERITY[a.severity].label}</Pill>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-ink-soft">
                  No events match these filters. Clear the search or choose a different type.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
