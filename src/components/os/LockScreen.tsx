import { useEffect } from "react";
import { formatDate, formatTime, useMobile, useNow } from "@/lib/os/clock";
import { useOS } from "@/lib/os/store";
import { Seal } from "./Seal.tsx";
import { Wallpaper } from "./Wallpaper.tsx";

export function LockScreen() {
  const now = useNow(1000);
  const unlock = useOS((s) => s.unlock);
  const mobile = useMobile();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        unlock();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [unlock]);

  return (
    <button
      type="button"
      className="os-root os-grain text-left"
      onClick={unlock}
      aria-label="Unlock Sovereign"
    >
      <Wallpaper dim={0.38} />
      <div className="relative z-10 flex h-full flex-col items-center justify-between px-6 py-16">
        <div className="flex items-center gap-2 text-steel">
          <Seal className="h-5 w-5" />
          <span className="text-[11px] font-medium tracking-[0.38em] uppercase">
            Sovereign
          </span>
        </div>
        <div className="text-center">
          <p className="font-sans text-[72px] leading-none font-semibold tracking-[-0.05em] text-fg tabular-nums sm:text-[112px]">
            {formatTime(now)}
          </p>
          <p className="mt-3 text-lg font-medium tracking-[-0.02em] text-steel">
            {formatDate(now, true)}
          </p>
        </div>
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-3 rounded-full bg-elevated/80 px-3 py-2 shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-fg)_10%,transparent)] backdrop-blur-md">
            <img
              src="/brand/operator.jpg"
              alt=""
              className="h-8 w-8 rounded-full object-cover"
            />
            <div className="pr-2 text-left">
              <p className="text-xs font-medium text-fg">Operator</p>
              <p className="font-mono text-[10px] text-subtle">meridian</p>
            </div>
          </div>
          <p className="text-[11px] tracking-[0.2em] text-muted uppercase">
            {mobile ? "Tap to enter" : "Press enter"}
          </p>
        </div>
      </div>
    </button>
  );
}
