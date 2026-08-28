import { DESKTOP_APPS, useOS } from "@/lib/os/store";
import { AppGlyph } from "./AppGlyph.tsx";

export function DesktopIcons() {
  const openApp = useOS((s) => s.openApp);
  return (
    <div className="absolute top-14 left-4 z-10 flex flex-col gap-4">
      {DESKTOP_APPS.map((app) => (
        <button
          key={app.id}
          type="button"
          onDoubleClick={() => openApp(app.id)}
          onClick={() => {
            if (window.innerWidth < 720) openApp(app.id);
          }}
          className="flex w-[76px] flex-col items-center gap-1.5 rounded-[14px] px-1 py-1.5 hover:bg-fg/8"
        >
          <AppGlyph appId={app.id} size={48} />
          <span className="text-center text-[11px] font-medium text-fg drop-shadow-[0_1px_4px_rgb(0_0_0_/_0.8)]">
            {app.name}
          </span>
        </button>
      ))}
    </div>
  );
}
