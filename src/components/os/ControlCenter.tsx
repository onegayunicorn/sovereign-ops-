import { Bluetooth, Moon, Volume2, Wifi, Lock } from "lucide-react";
import { useOS } from "@/lib/os/store";
import { cn } from "@/lib/utils";

export function ControlCenter() {
  const volume = useOS((s) => s.volume);
  const setVolume = useOS((s) => s.setVolume);
  const reduced = useOS((s) => s.reducedMotion);
  const setReducedMotion = useOS((s) => s.setReducedMotion);
  const lock = useOS((s) => s.lock);
  const closeOverlay = useOS((s) => s.closeOverlay);

  return (
    <div className="absolute inset-0 z-[80]" onClick={closeOverlay}>
      <div
        className="win-enter absolute top-12 right-3 w-[320px] rounded-[22px] bg-surface/94 p-4 shadow-[var(--shadow-win)] backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-2 gap-2">
          <Tile icon={Wifi} label="Radio" value="Guest" on />
          <Tile icon={Bluetooth} label="Near" value="Off" />
          <Tile
            icon={Moon}
            label="Motion"
            value={reduced ? "Reduced" : "Full"}
            on={!reduced}
            onClick={() => setReducedMotion(!reduced)}
          />
          <Tile
            icon={Lock}
            label="Session"
            value="Lock"
            onClick={() => {
              closeOverlay();
              lock();
            }}
          />
        </div>
        <div className="mt-3 rounded-[16px] bg-elevated px-3 py-3">
          <div className="mb-2 flex items-center gap-2 text-[12px] text-muted">
            <Volume2 className="h-4 w-4" />
            Stations
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full accent-steel"
            aria-label="Volume"
          />
        </div>
        <p className="mt-3 px-1 font-mono text-[10px] tracking-wide text-subtle">
          operator@meridian · telemetry /dev/null
        </p>
      </div>
    </div>
  );
}

function Tile({
  icon: Icon,
  label,
  value,
  on,
  onClick,
}: {
  icon: typeof Wifi;
  label: string;
  value: string;
  on?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 rounded-[16px] bg-elevated px-3 py-3 text-left",
        on && "ring-1 ring-steel/30",
      )}
    >
      <span
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full",
          on ? "bg-steel text-steel-fg" : "bg-panel text-muted",
        )}
      >
        <Icon className="h-4 w-4" />
      </span>
      <span>
        <span className="block text-[12px] font-medium text-fg">{label}</span>
        <span className="block text-[11px] text-muted">{value}</span>
      </span>
    </button>
  );
}
