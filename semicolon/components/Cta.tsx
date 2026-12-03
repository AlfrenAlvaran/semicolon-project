import { btn, btnLg, sectionHeading, wrap } from "@/lib/ui";

export default function Cta() {
  return (
    <section className="bg-ink py-20 text-white" aria-labelledby="cta-title">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-8`}>
        <div>
          <h2 id="cta-title" className={`${sectionHeading} max-w-[18ch]`}>
            Set up your first class this week
          </h2>
          <p className="mt-3 text-[#b9c4e2]">
            Create an instructor account, add a course, and invite your students.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="/register?role=instructor" className={`${btn.marker} ${btnLg}`}>
            Create instructor account
          </a>
          <a href="/join" className={`${btn.outline} ${btnLg}`}>
            Join a class
          </a>
        </div>
      </div>
    </section>
  );
}
