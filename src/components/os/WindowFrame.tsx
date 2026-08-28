import { useRef } from "react";
import { Minus, Square, X } from "lucide-react";
import { getApp } from "@/lib/os/apps";
import { useMobile } from "@/lib/os/clock";
import { useOS } from "@/lib/os/store";
import type { WindowInst } from "@/lib/os/types";
import { cn } from "@/lib/utils";
import { AppGlyph } from "./AppGlyph.tsx";
import { AppBody } from "@/components/apps/registry";

const HANDLES = [
  { dir: "n", className: "top-0 right-2 left-2 h-1 cursor-n-resize" },
  { dir: "s", className: "right-2 bottom-0 left-2 h-1 cursor-s-resize" },
  { dir: "e", className: "top-2 right-0 bottom-2 w-1 cursor-e-resize" },
  { dir: "w", className: "top-2 bottom-2 left-0 w-1 cursor-w-resize" },
  { dir: "ne", className: "top-0 right-0 h-2 w-2 cursor-ne-resize" },
  { dir: "nw", className: "top-0 left-0 h-2 w-2 cursor-nw-resize" },
  { dir: "se", className: "right-0 bottom-0 h-2 w-2 cursor-se-resize" },
  { dir: "sw", className: "bottom-0 left-0 h-2 w-2 cursor-sw-resize" },
] as const;

export function WindowFrame({ win }: { win: WindowInst }) {
  const mobile = useMobile();
  const focusWindow = useOS((s) => s.focusWindow);
  const closeWindow = useOS((s) => s.closeWindow);
  const minimizeWindow = useOS((s) => s.minimizeWindow);
  const toggleMaximize = useOS((s) => s.toggleMaximize);
  const moveWindow = useOS((s) => s.moveWindow);
  const resizeWindow = useOS((s) => s.resizeWindow);
  const reduced = useOS((s) => s.reducedMotion);
  const app = getApp(win.appId);
  const drag = useRef<{ dx: number; dy: number } | null>(null);

  if (win.minimized) return null;

  const vw = typeof window === "undefined" ? 1200 : window.innerWidth;
  const vh = typeof window === "undefined" ? 800 : window.innerHeight;
  const maximized = win.maximized || mobile;
  const style = maximized
    ? {
        top: 40,
        left: 0,
        width: vw,
        height: vh - 40 - (mobile ? 84 : 0),
        zIndex: win.z,
        borderRadius: mobile ? 0 : undefined,
      }
    : {
        top: win.y,
        left: win.x,
        width: win.w,
        height: win.h,
        zIndex: win.z,
      };

  const onDragStart = (e: React.PointerEvent) => {
    if (maximized || mobile) return;
    if ((e.target as HTMLElement).closest("button")) return;
    focusWindow(win.id);
    drag.current = { dx: e.clientX - win.x, dy: e.clientY - win.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onDragMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const x = Math.max(0, Math.min(vw - 120, e.clientX - drag.current.dx));
    const y = Math.max(40, Math.min(vh - 80, e.clientY - drag.current.dy));
    moveWindow(win.id, x, y);
  };

  const onDragEnd = () => {
    drag.current = null;
  };

  const onResizeStart = (dir: (typeof HANDLES)[number]["dir"]) => (e: React.PointerEvent) => {
    if (maximized || mobile) return;
    e.stopPropagation();
    focusWindow(win.id);
    const start = {
      x: e.clientX,
      y: e.clientY,
      wx: win.x,
      wy: win.y,
      ww: win.w,
      wh: win.h,
    };
    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - start.x;
      const dy = ev.clientY - start.y;
      let x = start.wx;
      let y = start.wy;
      let w = start.ww;
      let h = start.wh;
      if (dir.includes("e")) w = start.ww + dx;
      if (dir.includes("s")) h = start.wh + dy;
      if (dir.includes("w")) {
        x = start.wx + dx;
        w = start.ww - dx;
      }
      if (dir.includes("n")) {
        y = start.wy + dy;
        h = start.wh - dy;
      }
      w = Math.max(app.minSize.w, w);
      h = Math.max(app.minSize.h, h);
      if (dir.includes("w")) x = start.wx + (start.ww - w);
      if (dir.includes("n")) y = Math.max(40, start.wy + (start.wh - h));
      resizeWindow(win.id, x, y, w, h);
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <section
      className={cn(
        "absolute flex flex-col overflow-hidden bg-surface text-fg shadow-[var(--shadow-win)]",
        maximized ? "rounded-none md:rounded-t-[14px]" : "rounded-[14px]",
        !reduced && "win-enter",
      )}
      style={style}
      onPointerDown={() => focusWindow(win.id)}
      onContextMenu={(e) => e.stopPropagation()}
    >
      <header
        className="flex h-10 shrink-0 cursor-default items-center gap-2 border-b border-line px-2"
        onPointerDown={onDragStart}
        onPointerMove={onDragMove}
        onPointerUp={onDragEnd}
        onDoubleClick={() => !mobile && toggleMaximize(win.id)}
      >
        <AppGlyph appId={win.appId} size={22} />
        <span className="min-w-0 flex-1 truncate text-[12px] font-medium tracking-[-0.01em]">
          {win.title}
        </span>
        <div className="flex items-center">
          {!mobile && (
            <>
              <WinBtn label="Minimize" onClick={() => minimizeWindow(win.id)}>
                <Minus className="h-3.5 w-3.5" />
              </WinBtn>
              <WinBtn label="Maximize" onClick={() => toggleMaximize(win.id)}>
                <Square className="h-3 w-3" />
              </WinBtn>
            </>
          )}
          <WinBtn label="Close" danger onClick={() => closeWindow(win.id)}>
            <X className="h-3.5 w-3.5" />
          </WinBtn>
        </div>
      </header>
      <div className="relative min-h-0 flex-1 overflow-hidden bg-ink-soft">
        <AppBody appId={win.appId} payload={win.payload} />
      </div>
      {!maximized &&
        HANDLES.map((h) => (
          <div
            key={h.dir}
            className={cn("absolute z-10", h.className)}
            onPointerDown={onResizeStart(h.dir)}
          />
        ))}
    </section>
  );
}

function WinBtn({
  children,
  onClick,
  label,
  danger,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "flex h-7 w-7 items-center justify-center rounded-[8px] text-muted hover:bg-fg/8 hover:text-fg",
        danger && "hover:bg-danger/15 hover:text-danger",
      )}
    >
      {children}
    </button>
  );
}
