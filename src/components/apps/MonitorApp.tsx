import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Point = { t: string; cpu: number; mem: number; net: number };

function seed(): Point[] {
  const out: Point[] = [];
  let cpu = 18;
  let mem = 41;
  let net = 8;
  for (let i = 0; i < 24; i++) {
    cpu = Math.max(6, Math.min(72, cpu + (Math.random() - 0.48) * 10));
    mem = Math.max(32, Math.min(68, mem + (Math.random() - 0.5) * 4));
    net = Math.max(1, Math.min(40, net + (Math.random() - 0.45) * 8));
    out.push({ t: `${i}`, cpu: Math.round(cpu), mem: Math.round(mem), net: Math.round(net) });
  }
  return out;
}

export function MonitorApp() {
  const [data, setData] = useState<Point[]>(seed);
  const last = data[data.length - 1];

  useEffect(() => {
    const t = setInterval(() => {
      setData((prev) => {
        const p = prev[prev.length - 1];
        const next: Point = {
          t: String(Number(p.t) + 1),
          cpu: Math.max(6, Math.min(78, p.cpu + (Math.random() - 0.48) * 8)),
          mem: Math.max(32, Math.min(70, p.mem + (Math.random() - 0.5) * 3)),
          net: Math.max(1, Math.min(44, p.net + (Math.random() - 0.45) * 7)),
        };
        return [...prev.slice(1), next];
      });
    }, 1200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="os-scroll flex h-full flex-col gap-4 overflow-auto p-4">
      <div className="grid grid-cols-3 gap-2">
        <Stat label="CPU" value={`${last.cpu.toFixed(0)}%`} />
        <Stat label="Memory" value={`${last.mem.toFixed(0)}%`} />
        <Stat label="Radio" value={`${last.net.toFixed(0)} kb/s`} />
      </div>
      <div className="min-h-48 flex-1 rounded-[16px] bg-elevated p-3">
        <p className="mb-2 text-[11px] tracking-[0.16em] text-subtle uppercase">Load</p>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="cpuFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-steel)" stopOpacity={0.35} />
                <stop offset="100%" stopColor="var(--color-steel)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="t" hide />
            <YAxis hide domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                background: "var(--color-elevated)",
                border: "1px solid var(--color-line)",
                borderRadius: 10,
                fontSize: 12,
                color: "var(--color-fg)",
              }}
            />
            <Area
              type="monotone"
              dataKey="cpu"
              stroke="var(--color-steel)"
              fill="url(#cpuFill)"
              strokeWidth={1.5}
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey="mem"
              stroke="var(--color-muted)"
              fill="none"
              strokeWidth={1.2}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="font-mono text-[11px] text-subtle">
        compositor · vault.seal · stations.synth · net.guest
      </p>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[14px] bg-elevated px-3 py-3">
      <p className="text-[11px] tracking-[0.14em] text-subtle uppercase">{label}</p>
      <p className="mt-1 font-mono text-xl tabular-nums text-fg">{value}</p>
    </div>
  );
}
