import type { ReactNode } from "react";
import Brand from "./Brand";

type Props = {
  pitchTitle: string;
  pitchBody: string;
  children: ReactNode;
};

export default function AuthShell({ pitchTitle, pitchBody, children }: Props) {
  return (
    <div className="grid min-h-screen md:grid-cols-[5fr_6fr]">
      <aside className="flex flex-col justify-between gap-6 bg-ink p-6 text-white md:gap-12 md:px-12 md:py-10">
        <Brand href="/" dark />
        <div>
          <h1 className="max-w-[14ch] text-[clamp(2rem,3.4vw,3rem)] font-extrabold">{pitchTitle}</h1>
          <p className="mt-[18px] max-w-[40ch] text-[#b9c4e2]">{pitchBody}</p>
        </div>
        <p className="hidden text-[0.92rem] text-[#93a0c4] md:block">
          Write code. Run the tests. Get feedback.
        </p>
      </aside>
      <main className="grid place-items-center px-6 py-12" id="main">
        <div className="w-full max-w-[440px]">{children}</div>
      </main>
    </div>
  );
}
