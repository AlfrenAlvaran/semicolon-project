"use client";

import { useState } from "react";
import { btn, btnLg, wrap } from "@/lib/ui";

type Stage = "idle" | "failed" | "passed";

type Tok = [kind: "kw" | "fn" | "str" | "pl", text: string];

const TOK_CLASS: Record<Tok[0], string> = {
  kw: "text-[#ff9d7a]",
  fn: "text-[#7fb2ff]",
  str: "text-[#8ee0b2]",
  pl: "text-[#dbe3f5]",
};

const BUGGY: Tok[][] = [
  [["kw", "def "], ["fn", "reverse_words"], ["pl", "(text):"]],
  [["pl", "    words = text.split()"]],
  [["kw", "    return "], ["str", '" "'], ["pl", ".join(words)"]],
];

const FIXED: Tok[][] = [
  [["kw", "def "], ["fn", "reverse_words"], ["pl", "(text):"]],
  [["pl", "    words = text.split()"]],
  [["kw", "    return "], ["str", '" "'], ["pl", ".join(reversed(words))"]],
];

const TESTS = [
  { input: '"hello world"', expected: '"world hello"', buggyGot: '"hello world"' },
  { input: '"one"', expected: '"one"', buggyGot: '"one"' },
  { input: '"a b c"', expected: '"c b a"', buggyGot: '"a b c"' },
  { input: '""', expected: '""', buggyGot: '""' },
];

// With the buggy code, tests 1 and 3 fail.
const BUGGY_FAILS = new Set([0, 2]);

export default function Hero() {
  const [stage, setStage] = useState<Stage>("idle");
  const code = stage === "passed" ? FIXED : BUGGY;

  const runLabel =
    stage === "idle" ? "Run tests" : stage === "failed" ? "Apply fix and run" : "Reset example";

  function onRun() {
    if (stage === "idle") setStage("failed");
    else if (stage === "failed") setStage("passed");
    else setStage("idle");
  }

  const passedCount =
    stage === "passed" ? TESTS.length : stage === "failed" ? TESTS.length - BUGGY_FAILS.size : 0;

  return (
    <section className="pb-16 pt-12 md:pb-24 md:pt-[72px]" aria-labelledby="hero-title">
      <div className={`${wrap} grid items-start gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)]`}>
        <div>
          <h1
            id="hero-title"
            className="max-w-[14ch] text-[clamp(2.5rem,5.4vw,4.4rem)] font-extrabold"
          >
            Teach programming. Let the tests do the grading.
          </h1>
          <p className="mt-6 max-w-[52ch] text-xl text-ink-soft">
            Instructors publish lessons and coding exercises. Students write and run code in the
            browser. Every submission is checked against the instructor&apos;s test cases, so
            feedback arrives in seconds.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/register" className={`${btn.solid} ${btnLg}`}>
              Create an account
            </a>
            <a href="#how" className={`${btn.ghost} ${btnLg}`}>
              See how it works
            </a>
          </div>
          <p className="mt-7 max-w-[52ch] text-[0.95rem] text-ink-soft">
            For schools and universities. Instructors, students, administrators and department
            coordinators each get their own view.
          </p>
        </div>

        <div
          className="overflow-hidden rounded-[14px] bg-ink text-[#dbe3f5] shadow-[0_24px_48px_-24px_rgba(16,27,52,0.55)]"
          role="group"
          aria-label="Interactive example of a coding exercise"
        >
          <div className="flex items-center justify-between bg-[#0b1429] px-[18px] py-3 font-mono text-[0.82rem] text-[#93a0c4]">
            <span className="text-[#dbe3f5]">reverse_words.py</span>
            <span>Python 3.12</span>
          </div>

          <pre
            className="m-0 overflow-x-auto px-[18px] pb-5 pt-[18px] font-mono text-[0.92rem] leading-[1.75]"
            aria-label="Student's code"
          >
            {code.map((line, i) => (
              <div className="flex gap-4 whitespace-pre" key={i}>
                <span className="w-[1.2em] select-none text-right text-[#56648b]" aria-hidden="true">
                  {i + 1}
                </span>
                <code>
                  {line.map(([kind, text], j) => (
                    <span className={TOK_CLASS[kind]} key={j}>
                      {text}
                    </span>
                  ))}
                </code>
              </div>
            ))}
          </pre>

          <div className="flex flex-wrap items-center gap-3.5 border-t border-[#22305a] px-[18px] py-3.5">
            <button type="button" className={btn.marker} onClick={onRun}>
              {runLabel}
            </button>
            <span className="text-[0.92rem] text-[#a9b6d9]" aria-live="polite">
              {stage === "idle" && "Press the button to run the instructor's tests."}
              {stage === "failed" && "2 tests failed. Read the feedback, then fix the code."}
              {stage === "passed" && "All tests pass. Ready to submit."}
            </span>
          </div>

          <ul className="m-0 list-none border-t border-[#22305a] p-0 py-1.5" aria-label="Test results">
            {TESTS.map((t, i) => {
              const state =
                stage === "idle"
                  ? "waiting"
                  : stage === "passed" || !BUGGY_FAILS.has(i)
                    ? "pass"
                    : "fail";
              const iconCls =
                state === "pass"
                  ? "bg-mint text-white"
                  : state === "fail"
                    ? "bg-coral text-white"
                    : "bg-[#22305a] text-[#93a0c4]";
              return (
                <li className="flex gap-3 px-[18px] py-[9px] text-[0.92rem]" key={i}>
                  <span
                    className={`grid size-[22px] flex-none place-items-center rounded-full text-[0.8rem] font-bold ${iconCls}`}
                    aria-hidden="true"
                  >
                    {state === "pass" ? "✓" : state === "fail" ? "✕" : "–"}
                  </span>
                  <span className="flex min-w-0 flex-col gap-[3px]">
                    <span>
                      Test {i + 1}:{" "}
                      <code className="break-words text-white">reverse_words({t.input})</code>
                    </span>
                    {state === "fail" && (
                      <span className="text-[0.86rem] text-[#ffb3ad]">
                        Expected <code className="text-white">{t.expected}</code> but got{" "}
                        <code className="text-white">{t.buggyGot}</code>
                      </span>
                    )}
                  </span>
                  <span className="sr-only">
                    {state === "pass" ? "Passed" : state === "fail" ? "Failed" : "Not run yet"}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="bg-[#0b1429] px-[18px] py-3 font-mono text-[0.82rem] text-[#93a0c4]">
            {stage === "idle" ? "0 of 4 tests run" : `${passedCount} of ${TESTS.length} tests passing`}
          </div>
        </div>
      </div>
    </section>
  );
}
