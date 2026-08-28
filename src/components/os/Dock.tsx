import { useRef, useState } from "react";
import { LayoutGrid } from "lucide-react";
import { DOCK_APPS, useOS } from "@/lib/os/store";
import { useMobile } from "@/lib/os/clock";
import type { AppId } from "@/lib/os/types";
import { cn } from "@/lib/utils";
import { AppGlyph } from "./AppGlyph.tsx";

const MOBILE_DOCK: AppId[] = ["files", "mail", "photos", "notes", "terminal"];

export function Dock() {
  const windows = useOS((s) => s.windows);
  const openApp = useOS((s) => s.openApp);
  const setOverlay = useOS((s) => s.setOverlay);
  const overlay = useOS((s) => s.overlay);
  const mobile = useMobile();
  const row = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  const running = new Set(windows.map((w) => w.appId));
  const apps = mobile
    ? DOCK_APPS.filter((a) => MOBILE_DOCK.includes(a.id))
    : DOCK_APPS;

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-50 flex justify-center pb-[max(10px,env(safe-area-inset-bottom))]">
      <div
        ref={row}
        className="pointer-events-auto flex items-end gap-1.5 rounded-[22px] bg-surface/78 px-2 py-2 shadow-[var(--shadow-dock)] backdrop-blur-xl"
        onMouseLeave={() => setHover(null)}
      >
        {apps.map((app, i) => {
          const dist = hover === null ? 99 : Math.abs(hover - i);
          const scale = mobile ? 1 : hover === null ? 1 : Math.max(1, 1.28 - dist * 0.12);
          const isOn = running.has(app.id);
          return (
            <button
              key={app.id}
              type="button"
              title={app.name}
              aria-label={app.name}
              onMouseEnter={() => setHover(i)}
              onClick={() => openApp(app.id)}
              className="relative flex flex-col items-center"
              style={{
                transform: `translateY(${(1 - scale) * -10}px) scale(${scale})`,
                transition: "transform 150ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <AppGlyph appId={app.id} size={mobile ? 40 : 48} />
              <span
                className={cn(
                  "mt-1 h-1 w-1 rounded-full",
                  isOn ? "bg-steel" : "bg-transparent",
                )}
              />
            </button>
          );
        })}
        <span className="mx-0.5 mb-3 h-8 w-px bg-fg/12" />
        <button
          type="button"
          title="Launcher"
          aria-label="Launcher"
          onClick={() => setOverlay("launcher")}
          className={cn(
            "mb-1.5 flex h-12 w-12 items-center justify-center rounded-[22%] bg-panel text-steel shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-fg)_10%,transparent)]",
            overlay === "launcher" && "bg-fg/12 text-fg",
          )}
        >
          <LayoutGrid className="h-5 w-5" strokeWidth={1.6} />
        </button>
      </div>
    </div>
  );
}
