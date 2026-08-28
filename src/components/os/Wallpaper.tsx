import { WALLPAPERS } from "@/lib/os/apps";
import { useOS } from "@/lib/os/store";

export function Wallpaper({ dim = 0.28 }: { dim?: number }) {
  const id = useOS((s) => s.wallpaperId);
  const paper = WALLPAPERS.find((w) => w.id === id) ?? WALLPAPERS[0];
  return (
    <div className="absolute inset-0 overflow-hidden bg-ink">
      <img
        src={paper.src}
        alt=""
        className="h-full w-full object-cover"
        draggable={false}
      />
      <div
        className="absolute inset-0"
        style={{ background: `rgb(7 8 10 / ${dim})` }}
      />
    </div>
  );
}
