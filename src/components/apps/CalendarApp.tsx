import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const EVENTS: Record<string, string[]> = {
  "2026-08-28": ["Charter sealed", "Stations synthesizer ready"],
  "2026-08-12": ["Operator key issued"],
  "2026-09-01": ["Vault rotation"],
  "2026-09-04": ["Survey plates review"],
};

export function CalendarApp() {
  const [cursor, setCursor] = useState(() => new Date(2026, 7, 28));
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const label = cursor.toLocaleDateString(undefined, { month: "long", year: "numeric" });

  const cells = useMemo(() => {
    const first = new Date(year, month, 1);
    const start = (first.getDay() + 6) % 7;
    const days = new Date(year, month + 1, 0).getDate();
    const out: { d: number | null; key: string; events: string[] }[] = [];
    for (let i = 0; i < start; i++) out.push({ d: null, key: `e${i}`, events: [] });
    for (let d = 1; d <= days; d++) {
      const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      out.push({ d, key, events: EVENTS[key] ?? [] });
    }
    return out;
  }, [year, month]);

  const selectedKey = "2026-08-28";

  return (
    <div className="flex h-full min-h-0 flex-col p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-[-0.03em]">{label}</h2>
        <div className="flex gap-1">
          <NavBtn
            label="Previous month"
            onClick={() => setCursor(new Date(year, month - 1, 1))}
          >
            <ChevronLeft className="h-4 w-4" />
          </NavBtn>
          <NavBtn
            label="Next month"
            onClick={() => setCursor(new Date(year, month + 1, 1))}
          >
            <ChevronRight className="h-4 w-4" />
          </NavBtn>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[10px] tracking-[0.14em] text-subtle uppercase">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <div key={d} className="py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="mt-1 grid min-h-0 flex-1 grid-cols-7 grid-rows-6 gap-1">
        {cells.map((c) => (
          <div
            key={c.key}
            className={`rounded-[10px] p-1.5 ${
              c.d ? "bg-elevated/70" : ""
            } ${c.key === selectedKey ? "ring-1 ring-steel" : ""}`}
          >
            {c.d && (
              <>
                <div className="text-[11px] tabular-nums text-muted">{c.d}</div>
                {c.events.map((e) => (
                  <div
                    key={e}
                    className="mt-1 truncate rounded-full bg-panel px-1.5 py-0.5 text-[9px] text-steel"
                  >
                    {e}
                  </div>
                ))}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function NavBtn({
  children,
  onClick,
  label,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-8 w-8 items-center justify-center rounded-[8px] text-muted hover:bg-fg/8 hover:text-fg"
    >
      {children}
    </button>
  );
}
