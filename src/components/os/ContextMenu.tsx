import { useOS } from "@/lib/os/store";
import { WALLPAPERS } from "@/lib/os/apps";

export function ContextMenu({ x, y }: { x: number; y: number }) {
  const openApp = useOS((s) => s.openApp);
  const setOverlay = useOS((s) => s.setOverlay);
  const setWallpaper = useOS((s) => s.setWallpaper);
  const wallpaperId = useOS((s) => s.wallpaperId);
  const close = () => useOS.getState().setContextMenu(null);
  const left = Math.min(x, (typeof window === "undefined" ? 800 : window.innerWidth) - 220);
  const top = Math.min(y, (typeof window === "undefined" ? 600 : window.innerHeight) - 280);

  return (
    <div
      className="absolute z-[90] w-52 overflow-hidden rounded-[14px] bg-surface/96 py-1.5 shadow-[var(--shadow-win)]"
      style={{ left, top }}
      onClick={(e) => e.stopPropagation()}
    >
      <Item
        label="New note"
        onClick={() => {
          openApp("notes");
          useOS.getState().addNote();
          close();
        }}
      />
      <Item
        label="Open terminal"
        onClick={() => {
          openApp("terminal");
          close();
        }}
      />
      <Item
        label="Search"
        onClick={() => {
          setOverlay("spotlight");
          close();
        }}
      />
      <div className="my-1 h-px bg-line" />
      {WALLPAPERS.map((w) => (
        <Item
          key={w.id}
          label={w.name}
          active={wallpaperId === w.id}
          onClick={() => {
            setWallpaper(w.id);
            close();
          }}
        />
      ))}
      <div className="my-1 h-px bg-line" />
      <Item
        label="Settings"
        onClick={() => {
          openApp("settings");
          close();
        }}
      />
    </div>
  );
}

function Item({
  label,
  onClick,
  active,
}: {
  label: string;
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-8 w-full items-center px-3 text-left text-[12.5px] ${
        active ? "text-steel" : "text-fg hover:bg-fg/8"
      }`}
    >
      {label}
    </button>
  );
}
