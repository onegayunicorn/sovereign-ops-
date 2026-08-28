import { useState } from "react";
import { cn } from "@/lib/utils";

const KEYS = [
  ["C", "±", "%", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "="],
];

function apply(a: number, b: number, op: string) {
  switch (op) {
    case "+":
      return a + b;
    case "−":
      return a - b;
    case "×":
      return a * b;
    case "÷":
      return b === 0 ? NaN : a / b;
    default:
      return b;
  }
}

export function CalculatorApp() {
  const [display, setDisplay] = useState("0");
  const [acc, setAcc] = useState<number | null>(null);
  const [op, setOp] = useState<string | null>(null);
  const [fresh, setFresh] = useState(true);

  const input = (k: string) => {
    if (k === "C") {
      setDisplay("0");
      setAcc(null);
      setOp(null);
      setFresh(true);
      return;
    }
    if (k === "±") {
      setDisplay((d) => (d.startsWith("-") ? d.slice(1) : d === "0" ? d : `-${d}`));
      return;
    }
    if (k === "%") {
      setDisplay((d) => String(Number(d) / 100));
      setFresh(true);
      return;
    }
    if (k === ".") {
      setDisplay((d) => (fresh ? "0." : d.includes(".") ? d : `${d}.`));
      setFresh(false);
      return;
    }
    if ("0123456789".includes(k)) {
      setDisplay((d) => (fresh || d === "0" ? k : d + k));
      setFresh(false);
      return;
    }
    const n = Number(display);
    if (k === "=") {
      if (op && acc !== null) {
        const r = apply(acc, n, op);
        setDisplay(Number.isFinite(r) ? String(r) : "—");
        setAcc(null);
        setOp(null);
        setFresh(true);
      }
      return;
    }
    if (op && acc !== null && !fresh) {
      const r = apply(acc, n, op);
      setAcc(r);
      setDisplay(Number.isFinite(r) ? String(r) : "—");
    } else {
      setAcc(n);
    }
    setOp(k);
    setFresh(true);
  };

  return (
    <div className="flex h-full flex-col bg-ink p-3">
      <div className="flex h-20 items-end justify-end px-2">
        <p className="font-mono text-4xl tracking-tight text-fg tabular-nums">
          {display.length > 12 ? Number(display).toExponential(6) : display}
        </p>
      </div>
      <div className="grid flex-1 grid-cols-4 gap-1.5">
        {KEYS.flat().map((k) => {
          const opKey = "÷×−+=%±".includes(k);
          const wide = k === "0";
          return (
            <button
              key={k}
              type="button"
              onClick={() => input(k)}
              className={cn(
                "rounded-[12px] text-lg font-medium",
                wide && "col-span-2",
                k === "="
                  ? "bg-steel text-steel-fg"
                  : opKey
                    ? "bg-panel text-steel"
                    : "bg-elevated text-fg",
              )}
            >
              {k}
            </button>
          );
        })}
      </div>
    </div>
  );
}
