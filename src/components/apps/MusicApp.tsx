import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useOS } from "@/lib/os/store";
import { cn } from "@/lib/utils";

type Station = {
  id: string;
  name: string;
  blurb: string;
  freqs: number[];
};

const STATIONS: Station[] = [
  { id: "fjord", name: "Fjord", blurb: "Low fifth, cold air.", freqs: [110, 165, 220] },
  { id: "hall", name: "Hall", blurb: "A room tone with a pulse.", freqs: [98, 147, 196, 294] },
  { id: "ridge", name: "Ridge", blurb: "Thin wind over stone.", freqs: [130.8, 196, 261.6] },
];

export function MusicApp() {
  const volume = useOS((s) => s.volume);
  const [stationId, setStationId] = useState("fjord");
  const [playing, setPlaying] = useState(false);
  const [levels, setLevels] = useState([0.2, 0.35, 0.15, 0.4, 0.22, 0.3, 0.18, 0.28]);
  const audio = useRef<{
    ctx: AudioContext;
    master: GainNode;
    osc: OscillatorNode[];
    gains: GainNode[];
  } | null>(null);
  const station = STATIONS.find((s) => s.id === stationId) ?? STATIONS[0];

  const stop = () => {
    const a = audio.current;
    if (!a) return;
    a.osc.forEach((o) => {
      try {
        o.stop();
      } catch {
        /* already stopped */
      }
    });
    void a.ctx.close();
    audio.current = null;
  };

  const start = async (s: Station) => {
    stop();
    const ctx = new AudioContext();
    const master = ctx.createGain();
    master.gain.value = volume * 0.12;
    master.connect(ctx.destination);
    const osc: OscillatorNode[] = [];
    const gains: GainNode[] = [];
    s.freqs.forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = i === 0 ? "sine" : "triangle";
      o.frequency.value = f;
      g.gain.value = 0.18 / (i + 1);
      const lfo = ctx.createOscillator();
      const lg = ctx.createGain();
      lfo.frequency.value = 0.04 + i * 0.03;
      lg.gain.value = 4 + i;
      lfo.connect(lg);
      lg.connect(o.frequency);
      o.connect(g);
      g.connect(master);
      o.start();
      lfo.start();
      osc.push(o);
      gains.push(g);
    });
    audio.current = { ctx, master, osc, gains };
    if (ctx.state === "suspended") await ctx.resume();
  };

  useEffect(() => {
    if (audio.current) audio.current.master.gain.value = volume * 0.12;
  }, [volume]);

  useEffect(() => {
    return () => stop();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setLevels((prev) => prev.map((v, i) => {
        const n = v + (Math.random() - 0.5) * 0.25;
        return Math.max(0.08, Math.min(1, n + Math.sin(Date.now() / (400 + i * 90)) * 0.04));
      }));
    }, 80);
    return () => clearInterval(t);
  }, [playing]);

  const toggle = async () => {
    if (playing) {
      stop();
      setPlaying(false);
      return;
    }
    await start(station);
    setPlaying(true);
  };

  const pick = async (id: string) => {
    setStationId(id);
    const s = STATIONS.find((x) => x.id === id) ?? STATIONS[0];
    if (playing) await start(s);
  };

  return (
    <div className="flex h-full flex-col p-5">
      <p className="text-[11px] tracking-[0.18em] text-subtle uppercase">Stations</p>
      <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em]">{station.name}</h2>
      <p className="mt-1 text-[13px] text-muted">{station.blurb}</p>

      <div className="mt-6 flex h-24 items-end justify-center gap-1.5">
        {levels.map((lv, i) => (
          <span
            key={i}
            className="w-2 rounded-full bg-steel"
            style={{ height: `${playing ? 12 + lv * 72 : 10}px`, opacity: playing ? 0.55 + lv * 0.45 : 0.25 }}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => void toggle()}
        className="mx-auto mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-steel text-steel-fg"
        aria-label={playing ? "Pause" : "Play"}
      >
        {playing ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
      </button>

      <ul className="mt-8 space-y-1">
        {STATIONS.map((s) => (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => void pick(s.id)}
              className={cn(
                "flex w-full items-center justify-between rounded-[12px] px-3 py-2.5 text-left",
                s.id === stationId ? "bg-fg/8" : "hover:bg-fg/5",
              )}
            >
              <span>
                <span className="block text-[13px] font-medium text-fg">{s.name}</span>
                <span className="block text-[11px] text-muted">{s.blurb}</span>
              </span>
              {s.id === stationId && playing && (
                <span className="h-1.5 w-1.5 rounded-full bg-live" />
              )}
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-auto pt-4 font-mono text-[10px] text-subtle">
        On-device synthesis · no stream
      </p>
    </div>
  );
}
