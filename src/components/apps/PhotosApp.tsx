import { useEffect, useMemo, useState } from "react";
import { WALLPAPERS } from "@/lib/os/apps";

const PLATES = [
  ...WALLPAPERS.map((w) => ({
    id: w.id,
    name: w.name,
    src: w.src,
    place: w.credit,
  })),
  { id: "tide", name: "Tide", src: "/photos/tide.jpg", place: "Night water" },
  { id: "observatory", name: "Observatory", src: "/photos/observatory.jpg", place: "Dome, open slit" },
  { id: "rain", name: "Rain", src: "/photos/rain.jpg", place: "Glass, after hours" },
];

export function PhotosApp({ payload }: { payload?: Record<string, string> }) {
  const initial = payload?.photoId && PLATES.some((p) => p.id === payload.photoId)
    ? payload.photoId
    : PLATES[0].id;
  const [id, setId] = useState(initial);
  useEffect(() => {
    if (payload?.photoId && PLATES.some((p) => p.id === payload.photoId)) {
      setId(payload.photoId);
    }
  }, [payload?.photoId]);
  const plate = useMemo(
    () => PLATES.find((p) => p.id === id) ?? PLATES[0],
    [id],
  );

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="relative min-h-0 flex-1 bg-ink">
        <img
          src={plate.src}
          alt={plate.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent px-4 py-3">
          <p className="text-sm font-medium text-fg">{plate.name}</p>
          <p className="text-[12px] text-muted">{plate.place}</p>
        </div>
      </div>
      <div className="os-scroll flex gap-2 overflow-x-auto border-t border-line bg-elevated p-2">
        {PLATES.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setId(p.id)}
            className={`h-14 w-20 shrink-0 overflow-hidden rounded-[8px] ring-1 ${
              p.id === id ? "ring-steel" : "ring-transparent"
            }`}
            aria-label={p.name}
          >
            <img src={p.src} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
