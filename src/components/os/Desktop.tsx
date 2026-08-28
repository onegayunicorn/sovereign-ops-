import { useEffect } from "react";
import { useOS } from "@/lib/os/store";
import { ControlCenter } from "./ControlCenter.tsx";
import { ContextMenu } from "./ContextMenu.tsx";
import { DesktopIcons } from "./DesktopIcons.tsx";
import { Dock } from "./Dock.tsx";
import { Launcher } from "./Launcher.tsx";
import { NotificationCenter } from "./NotificationCenter.tsx";
import { Spotlight } from "./Spotlight.tsx";
import { TopBar } from "./TopBar.tsx";
import { Wallpaper } from "./Wallpaper.tsx";
import { WindowFrame } from "./WindowFrame.tsx";

export function Desktop() {
  const windows = useOS((s) => s.windows);
  const overlay = useOS((s) => s.overlay);
  const contextMenu = useOS((s) => s.contextMenu);
  const closeOverlay = useOS((s) => s.closeOverlay);
  const setOverlay = useOS((s) => s.setOverlay);
  const setContextMenu = useOS((s) => s.setContextMenu);
  const lock = useOS((s) => s.lock);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const meta = e.metaKey || e.ctrlKey;
      if (meta && e.key.toLowerCase() === " ") {
        e.preventDefault();
        setOverlay("spotlight");
      } else if (meta && e.key.toLowerCase() === "l") {
        e.preventDefault();
        lock();
      } else if (e.key === "Escape") {
        closeOverlay();
        setContextMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeOverlay, lock, setContextMenu, setOverlay]);

  const dismiss = () => {
    closeOverlay();
    setContextMenu(null);
  };

  return (
    <div className="os-root os-grain">
      <div
        className="absolute inset-0 z-0"
        onClick={dismiss}
        onContextMenu={(e) => {
          e.preventDefault();
          setContextMenu({ x: e.clientX, y: e.clientY });
        }}
      >
        <Wallpaper dim={0.22} />
      </div>
      <div onPointerDown={(e) => e.stopPropagation()}>
        <TopBar />
      </div>
      <div onContextMenu={(e) => e.stopPropagation()}>
        <DesktopIcons />
      </div>
      <div className="absolute inset-0 z-20">
        {windows.map((w) => (
          <WindowFrame key={w.id} win={w} />
        ))}
      </div>
      <div
        onPointerDown={(e) => e.stopPropagation()}
        onContextMenu={(e) => e.stopPropagation()}
      >
        <Dock />
      </div>
      {overlay === "launcher" && <Launcher />}
      {overlay === "spotlight" && <Spotlight />}
      {overlay === "control" && <ControlCenter />}
      {overlay === "notifications" && <NotificationCenter />}
      {contextMenu && <ContextMenu x={contextMenu.x} y={contextMenu.y} />}
    </div>
  );
}
