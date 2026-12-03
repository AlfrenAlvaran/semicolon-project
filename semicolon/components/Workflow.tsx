import { STEPS } from "@/lib/content";
import { sectionHeading, wrap } from "@/lib/ui";

export default function Workflow() {
  return (
    <section className="bg-paper-2 py-16 md:py-24" id="how" aria-labelledby="how-title">
      <div className={wrap}>
        <div className="mb-12 max-w-[62ch]">
          <h2 id="how-title" className={sectionHeading}>
            From a blank exercise to a graded submission
          </h2>
          <p className="mt-3.5 text-ink-soft">One flow connects the people in your department.</p>
        </div>

        <ol className="m-0 grid list-none gap-7 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li className="flex flex-col gap-[18px] border-t-[3px] border-ink pt-5" key={s.title}>
              <span
                aria-hidden="true"
                className="grid size-[38px] place-items-center rounded-full bg-cobalt font-display font-bold text-white"
              >
                {i + 1}
              </span>
              <div>
                <p className="mb-1.5 text-[0.92rem] font-semibold text-cobalt-dark">{s.who}</p>
                <h3 className="mb-2.5 text-[1.35rem] font-bold">{s.title}</h3>
                <p className="text-base text-ink-soft">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
