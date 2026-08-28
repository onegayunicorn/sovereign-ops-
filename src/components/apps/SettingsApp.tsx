import { WALLPAPERS } from "@/lib/os/apps";
import { useOS } from "@/lib/os/store";
import { cn } from "@/lib/utils";
import { Seal } from "@/components/os/Seal";

export function SettingsApp() {
  const wallpaperId = useOS((s) => s.wallpaperId);
  const setWallpaper = useOS((s) => s.setWallpaper);
  const volume = useOS((s) => s.volume);
  const setVolume = useOS((s) => s.setVolume);
  const reduced = useOS((s) => s.reducedMotion);
  const setReducedMotion = useOS((s) => s.setReducedMotion);

  return (
    <div className="os-scroll h-full overflow-auto p-5">
      <h2 className="text-lg font-semibold tracking-[-0.03em]">Settings</h2>
      <p className="mt-1 text-[13px] text-muted">Local only. Nothing is synced.</p>

      <section className="mt-6">
        <h3 className="text-[11px] font-medium tracking-[0.16em] text-subtle uppercase">
          Wallpaper
        </h3>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {WALLPAPERS.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => setWallpaper(w.id)}
              className={cn(
                "overflow-hidden rounded-[14px] text-left ring-1 ring-transparent",
                wallpaperId === w.id && "ring-steel",
              )}
            >
              <img src={w.src} alt="" className="h-24 w-full object-cover" />
              <span className="flex items-center justify-between bg-elevated px-3 py-2">
                <span className="text-[12px] font-medium text-fg">{w.name}</span>
                <span className="text-[10px] text-subtle">{w.credit}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-[16px] bg-elevated p-4">
          <p className="text-[12px] font-medium text-fg">Stations volume</p>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="mt-3 w-full accent-steel"
            aria-label="Volume"
          />
        </div>
        <button
          type="button"
          onClick={() => setReducedMotion(!reduced)}
          className="rounded-[16px] bg-elevated p-4 text-left"
        >
          <p className="text-[12px] font-medium text-fg">Motion</p>
          <p className="mt-1 text-[12px] text-muted">
            {reduced ? "Reduced — boot and windows stay still." : "Full — short, quiet motion."}
          </p>
        </button>
      </section>

      <section className="mt-6 flex items-center gap-4 rounded-[16px] bg-elevated p-4">
        <Seal className="h-12 w-12" />
        <div>
          <p className="text-sm font-medium text-fg">Sovereign 1.0</p>
          <p className="mt-0.5 font-mono text-[11px] text-muted">
            meridian · kernel 0.9.4-steel · telemetry /dev/null
          </p>
        </div>
      </section>
    </div>
  );
}
