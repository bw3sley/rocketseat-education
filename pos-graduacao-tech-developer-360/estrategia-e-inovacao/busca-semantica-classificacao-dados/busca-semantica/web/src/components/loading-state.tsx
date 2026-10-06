import { useEffect, useState } from "react";

import { LOADING_STEPS, LOADING_STEP_INTERVAL_MS } from "../constants/ui";

const PROGRESS_WIDTHS = ["w-1/4", "w-1/2", "w-3/4"];

export function LoadingState() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStep(current => Math.min(current + 1, LOADING_STEPS.length - 1));
    }, LOADING_STEP_INTERVAL_MS);

    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex w-full flex-col items-center gap-5.5 border-t border-ink/10 pt-10">
      <div className="font-serif text-[30px] leading-[1.1] italic">Rodando o projetor…</div>

      <div className="flex flex-col items-center gap-2.5">
        {LOADING_STEPS.map((label, index) => {
          const done = index < step;
          const active = index === step;

          return (
            <div
              key={label}
              className={`flex items-center gap-2.5 font-mono text-xs leading-4 tracking-[0.06em] uppercase ${
                done || active ? "text-ink" : "text-muted-dim"
              }`}
            >
              <span
                className={`h-[7px] w-[7px] rounded-full border-[1.5px] box-border ${
                  done ? "border-accent bg-accent" : active ? "border-accent bg-transparent" : "border-muted-dim/60 bg-transparent"
                }`}
              />
              {label}
            </div>
          );
        })}
      </div>

      <div className="h-[3px] w-full max-w-[300px] overflow-hidden rounded-full bg-ink/10">
        <div className={`h-full bg-accent transition-[width] duration-700 ease-out ${PROGRESS_WIDTHS[step]}`} />
      </div>

      <div className="flex w-full flex-col gap-3.5">
        {["50%", "38%", "46%"].map((width, index) => (
          <div
            key={index}
            className="flex animate-pulse flex-col items-center gap-3 rounded-[18px] border border-ink/8 bg-card p-8"
          >
            <div className="h-26 w-18 rounded-md bg-ink/10" />
            <div className="h-4.5 rounded bg-ink/10" style={{ width }} />
            <div className="h-2.5 w-[28%] rounded bg-ink/10" />
            <div className="mt-2 h-1 w-[64%] rounded-full bg-ink/10" />
          </div>
        ))}
      </div>
    </div>
  );
}
