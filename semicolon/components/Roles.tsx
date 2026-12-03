"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ROLES } from "@/lib/content";
import { sectionHeading, wrap } from "@/lib/ui";

export default function Roles() {
  const [active, setActive] = useState(ROLES[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const role = ROLES.find((r) => r.id === active) ?? ROLES[0];

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const idx = ROLES.findIndex((r) => r.id === active);
    let next = idx;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (idx + 1) % ROLES.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (idx - 1 + ROLES.length) % ROLES.length;
    else return;
    e.preventDefault();
    const id = ROLES[next].id;
    setActive(id);
    tabRefs.current[id]?.focus();
  }

  return (
    <section className="py-16 md:py-24" id="roles" aria-labelledby="roles-title">
      <div className={wrap}>
        <div className="mb-12 max-w-[62ch]">
          <h2 id="roles-title" className={sectionHeading}>
            Everyone gets the tools for their part
          </h2>
          <p className="mt-3.5 text-ink-soft">
            Choose a role to see what it can do. Each one signs in to a view built for that job,
            nothing more.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
          <div
            className="flex flex-wrap gap-2 lg:flex-col"
            role="tablist"
            aria-label="Roles"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
          >
            {ROLES.map((r) => (
              <button
                key={r.id}
                ref={(el) => {
                  tabRefs.current[r.id] = el;
                }}
                role="tab"
                id={`tab-${r.id}`}
                aria-selected={active === r.id}
                aria-controls={`panel-${r.id}`}
                tabIndex={active === r.id ? 0 : -1}
                onClick={() => setActive(r.id)}
                type="button"
                className="flex cursor-pointer items-center justify-between gap-3 rounded-[10px] border-2 border-line bg-transparent px-[18px] py-4 text-left text-[1.05rem] font-semibold leading-snug text-ink transition-colors hover:border-ink aria-selected:border-ink aria-selected:bg-ink aria-selected:text-white"
              >
                <span>{r.name}</span>
                {r.optional && (
                  <span className="flex-none rounded-full bg-marker px-[9px] py-[3px] text-[0.78rem] font-semibold text-ink">
                    Optional
                  </span>
                )}
              </button>
            ))}
          </div>

          <div
            className="rounded-[14px] border-2 border-ink bg-white p-6 sm:p-9 lg:min-h-[420px]"
            role="tabpanel"
            id={`panel-${role.id}`}
            aria-labelledby={`tab-${role.id}`}
            tabIndex={0}
          >
            <h3 className="text-[1.9rem] font-bold">{role.name}</h3>
            <p className="mt-2.5 max-w-[56ch] text-ink-soft">{role.summary}</p>
            <ul className="mt-7 grid list-none gap-x-7 gap-y-3.5 p-0 sm:grid-cols-2">
              {role.abilities.map((a) => (
                <li key={a} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid size-[22px] flex-none place-items-center rounded-full bg-mint text-[0.78rem] font-bold text-white"
                  >
                    ✓
                  </span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
