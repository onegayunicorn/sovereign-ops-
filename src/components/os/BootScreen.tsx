import { useEffect, useState } from "react";
import { useOS } from "@/lib/os/store";
import { Seal } from "./Seal.tsx";

const LINES = [
  "meridian seal verified",
  "vault mounted · local only",
  "compositor online",
  "telemetry → /dev/null",
];

export function BootScreen() {
  const finishBoot = useOS((s) => s.finishBoot);
  const reduced = useOS((s) => s.reducedMotion);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduced) {
      const t = setTimeout(finishBoot, 200);
      return () => clearTimeout(t);
    }
    const timers = [
      setTimeout(() => setStep(1), 400),
      setTimeout(() => setStep(2), 1100),
      setTimeout(() => setStep(3), 1700),
      setTimeout(() => setStep(4), 2300),
      setTimeout(finishBoot, 3100),
    ];
    return () => timers.forEach(clearTimeout);
  }, [finishBoot, reduced]);

  return (
    <button
      type="button"
      className="os-root os-grain flex flex-col items-center justify-center bg-ink text-fg"
      onClick={finishBoot}
      aria-label="Skip boot"
    >
      <div className="relative z-10 flex flex-col items-center gap-8">
        <Seal className="h-20 w-20" draw={!reduced} />
        <div className="text-center">
          <p
            className="boot-rise text-[11px] font-medium tracking-[0.42em] text-muted uppercase"
            style={{ animationDelay: "500ms" }}
          >
            Sovereign
          </p>
          <h1
            className="boot-rise mt-3 font-sans text-4xl font-semibold tracking-[-0.04em] text-fg md:text-5xl"
            style={{ animationDelay: "700ms" }}
          >
            Meridian
          </h1>
        </div>
        <ul className="min-h-24 font-mono text-[11px] tracking-wide text-subtle">
          {LINES.slice(0, Math.max(0, step - 1)).map((line) => (
            <li key={line} className="boot-rise py-0.5">
              <span className="text-live">ok</span>
              <span className="mx-2 text-line">·</span>
              {line}
            </li>
          ))}
        </ul>
      </div>
      <p className="absolute bottom-8 z-10 text-[11px] tracking-[0.18em] text-subtle uppercase">
        Click to skip
      </p>
    </button>
  );
}
