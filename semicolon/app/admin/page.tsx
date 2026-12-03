import Link from "next/link";
import { BarChart, HBars } from "@/components/admin/charts";
import { PageHeader, Pill } from "@/components/admin/ui";
import { card } from "@/components/admin/styles";
import {
  ACTIVITY,
  KIND_LABEL,
  LANGUAGE_CONFIG,
  REGISTRATIONS,
  ROLE_LABEL,
  ROLE_TOTALS,
  SUBMISSIONS_30,
  dayLabels,
} from "@/lib/admin-data";
import { btn } from "@/lib/ui";

const STATS = [
  { label: "Total users", value: "1,174", note: "37 joined this week" },
  { label: "Active classes", value: "46", note: "12 instructors teaching" },
  { label: "Submissions today", value: "438", note: "71% passed every test" },
  { label: "Code runner queue", value: "3 jobs", note: "Average wait 1.4 seconds" },
];

export default function AdminOverview() {
  const pending = REGISTRATIONS.length;
  const last14 = SUBMISSIONS_30.slice(-14);
  const labels14 = dayLabels(14);
  const enabledLangs = LANGUAGE_CONFIG.filter((l) => l.enabled);

  return (
    <>
      <PageHeader
        title="Platform overview"
        description="How the platform is doing right now: people, classes, submissions and the code runner."
      />

      {pending > 0 && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-marker bg-[#fff6d6] px-5 py-4">
          <p className="font-semibold">
            {pending} registrations are waiting for your review.
          </p>
          <Link href="/admin/registrations" className={`${btn.marker} !bg-ink !text-white hover:!bg-cobalt-dark`}>
            Review registrations
          </Link>
        </div>
      )}

      <section aria-label="Key numbers" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className={`${card} p-5`}>
            <p className="text-[0.92rem] font-medium text-ink-soft">{s.label}</p>
            <p className="mt-1 font-display text-[2rem] font-bold leading-tight">{s.value}</p>
            <p className="mt-1 text-[0.88rem] text-ink-soft">{s.note}</p>
          </div>
        ))}
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <section className={`${card} p-6`} aria-labelledby="sub-title">
          <div className="mb-5 flex items-baseline justify-between gap-3">
            <h2 id="sub-title" className="text-xl font-bold">
              Submissions, last 14 days
            </h2>
            <Link href="/admin/analytics" className="text-[0.92rem] font-semibold text-cobalt-dark underline underline-offset-4">
              All analytics
            </Link>
          </div>
          <BarChart
            values={last14}
            labels={labels14}
            ariaLabel={`Daily submissions from ${labels14[0]} to ${labels14[13]}, between ${Math.min(...last14)} and ${Math.max(...last14)} per day`}
          />
        </section>

        <section className={`${card} p-6`} aria-labelledby="role-title">
          <h2 id="role-title" className="mb-5 text-xl font-bold">
            People by role
          </h2>
          <HBars items={ROLE_TOTALS.map((r) => ({ label: ROLE_LABEL[r.role], value: r.count }))} />
        </section>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <section className={`${card} p-6`} aria-labelledby="act-title">
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <h2 id="act-title" className="text-xl font-bold">
              Recent activity
            </h2>
            <Link href="/admin/activity" className="text-[0.92rem] font-semibold text-cobalt-dark underline underline-offset-4">
              Open activity log
            </Link>
          </div>
          <ul className="m-0 list-none p-0">
            {ACTIVITY.slice(0, 6).map((a) => (
              <li key={a.id} className="flex items-start justify-between gap-4 border-t border-line py-3">
                <div className="min-w-0">
                  <p className="text-[0.95rem]">
                    <span className="font-semibold">{a.actor}</span> {a.action.toLowerCase()}
                  </p>
                  <p className="truncate text-[0.88rem] text-ink-soft">
                    {a.target} · {a.time.slice(11)}
                  </p>
                </div>
                <Pill tone={a.severity === "error" ? "red" : a.severity === "warning" ? "yellow" : "gray"}>
                  {KIND_LABEL[a.kind]}
                </Pill>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${card} p-6`} aria-labelledby="lang-title">
          <div className="mb-5 flex items-baseline justify-between gap-3">
            <h2 id="lang-title" className="text-xl font-bold">
              Languages in use
            </h2>
            <Link href="/admin/languages" className="text-[0.92rem] font-semibold text-cobalt-dark underline underline-offset-4">
              Configure
            </Link>
          </div>
          <HBars
            items={enabledLangs.map((l) => ({ label: `${l.name} ${l.version}`, value: l.share }))}
            suffix="%"
            max={100}
          />
          <p className="mt-4 text-[0.88rem] text-ink-soft">Share of all submissions. Only languages that are on appear here.</p>
        </section>
      </div>
    </>
  );
}
