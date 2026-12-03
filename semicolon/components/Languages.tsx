"use client";

import { useState } from "react";
import { LANGUAGES } from "@/lib/content";
import { sectionHeading, wrap } from "@/lib/ui";

export default function Languages() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>(
    Object.fromEntries(LANGUAGES.map((l) => [l.id, l.on])),
  );
  const count = Object.values(enabled).filter(Boolean).length;

  return (
    <section className="py-16 md:py-24" id="languages" aria-labelledby="lang-title">
      <div className={`${wrap} grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)]`}>
        <div>
          <h2 id="lang-title" className={sectionHeading}>
            Offer only the languages you teach
          </h2>
          <p className="mt-4 max-w-[50ch] text-ink-soft">
            Administrators switch programming languages on or off for the whole platform. Students
            see the languages that are on when they open an exercise.
          </p>
          <p className="mt-7 font-display text-2xl font-bold" aria-live="polite">
            {count} {count === 1 ? "language" : "languages"} on
          </p>
        </div>

        <div
          className="rounded-[14px] border-2 border-ink bg-white p-6"
          role="group"
          aria-label="Example language settings"
        >
          <p className="mb-2 font-display text-lg font-bold">Language settings</p>
          <ul className="m-0 list-none p-0">
            {LANGUAGES.map((l) => (
              <li key={l.id} className="flex items-center justify-between border-t border-line py-3.5">
                <div>
                  <span className="font-semibold">{l.name}</span>
                  <span className="ml-2.5 font-mono text-[0.82rem] text-ink-soft">{l.version}</span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={enabled[l.id]}
                  aria-label={`${l.name} enabled`}
                  onClick={() => setEnabled((prev) => ({ ...prev, [l.id]: !prev[l.id] }))}
                  className="group relative h-7 w-12 cursor-pointer rounded-full border-0 bg-[#b4bfd1] p-0 transition-colors aria-checked:bg-mint"
                >
                  <span className="absolute left-[3px] top-[3px] size-[22px] rounded-full bg-white transition-transform group-aria-checked:translate-x-5" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
