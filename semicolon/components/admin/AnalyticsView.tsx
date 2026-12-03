"use client";

import { useState } from "react";
import { BarChart, HBars, LineChart } from "./charts";
import { PageHeader, card } from "./ui";
import {
  COMPLETION_BY_DEPARTMENT,
  LANGUAGE_CONFIG,
  NEW_USERS_30,
  PASS_RATE_30,
  SUBMISSIONS_30,
  avg,
  dayLabels,
  sum,
} from "@/lib/admin-data";

const RANGES = [7, 14, 30] as const;

export default function AnalyticsView() {
  const [range, setRange] = useState<(typeof RANGES)[number]>(14);

  const labels = dayLabels(range);
  const subs = SUBMISSIONS_30.slice(-range);
  const users = NEW_USERS_30.slice(-range);
  const pass = PASS_RATE_30.slice(-range);

  const tiles = [
    { label: "Submissions", value: sum(subs).toLocaleString(), note: `${Math.round(avg(subs))} per day` },
    { label: "New users", value: sum(users).toLocaleString(), note: `${Math.round(avg(users))} per day` },
    { label: "Passed every test", value: `${Math.round(avg(pass))}%`, note: "Average across the period" },
    { label: "Busiest day", value: labels[subs.indexOf(Math.max(...subs))], note: `${Math.max(...subs)} submissions` },
  ];

  return (
    <>
      <PageHeader
        title="Analytics"
        description="Platform-wide trends. Pick a period to compare submissions, sign-ups and pass rates."
        actions={
          <div role="group" aria-label="Period" className="inline-flex overflow-hidden rounded-[10px] border-2 border-ink">
            {RANGES.map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={range === r}
                onClick={() => setRange(r)}
                className="cursor-pointer border-0 bg-white px-4 py-2 text-[0.92rem] font-semibold text-ink aria-pressed:bg-ink aria-pressed:text-white"
              >
                Last {r} days
              </button>
            ))}
          </div>
        }
      />

      <section aria-label="Summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.label} className={`${card} p-5`}>
            <p className="text-[0.92rem] font-medium text-ink-soft">{t.label}</p>
            <p className="mt-1 font-display text-[2rem] font-bold leading-tight">{t.value}</p>
            <p className="mt-1 text-[0.88rem] text-ink-soft">{t.note}</p>
          </div>
        ))}
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className={`${card} p-6`} aria-labelledby="a-sub">
          <h2 id="a-sub" className="mb-5 text-xl font-bold">
            Submissions per day
          </h2>
          <BarChart
            values={subs}
            labels={labels}
            ariaLabel={`Submissions per day over the last ${range} days, total ${sum(subs)}`}
          />
        </section>

        <section className={`${card} p-6`} aria-labelledby="a-users">
          <h2 id="a-users" className="mb-5 text-xl font-bold">
            New users per day
          </h2>
          <LineChart
            values={users}
            labels={labels}
            ariaLabel={`New users per day over the last ${range} days, total ${sum(users)}`}
          />
        </section>

        <section className={`${card} p-6`} aria-labelledby="a-lang">
          <h2 id="a-lang" className="mb-1 text-xl font-bold">
            Pass rate by language
          </h2>
          <p className="mb-5 text-[0.92rem] text-ink-soft">Share of submissions that passed every test.</p>
          <HBars
            items={LANGUAGE_CONFIG.filter((l) => l.passRate > 0).map((l) => ({ label: l.name, value: l.passRate }))}
            suffix="%"
            max={100}
          />
        </section>

        <section className={`${card} p-6`} aria-labelledby="a-dept">
          <h2 id="a-dept" className="mb-1 text-xl font-bold">
            Course completion by department
          </h2>
          <p className="mb-5 text-[0.92rem] text-ink-soft">Students who finished all required activities.</p>
          <HBars items={COMPLETION_BY_DEPARTMENT} suffix="%" max={100} />
        </section>
      </div>
    </>
  );
}
