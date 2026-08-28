import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { APPS } from "@/lib/os/apps";
import { useOS } from "@/lib/os/store";
import { AppGlyph } from "./AppGlyph.tsx";

const CATS = [
  { id: "all", label: "All" },
  { id: "system", label: "System" },
  { id: "create", label: "Create" },
  { id: "connect", label: "Connect" },
  { id: "media", label: "Media" },
] as const;

export function Launcher() {
  const openApp = useOS((s) => s.openApp);
  const closeOverlay = useOS((s) => s.closeOverlay);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<(typeof CATS)[number]["id"]>("all");

  const items = useMemo(() => {
    const query = q.trim().toLowerCase();
    return APPS.filter((a) => {
      if (cat !== "all" && a.category !== cat) return false;
      if (!query) return true;
      return (
        a.name.toLowerCase().includes(query) ||
        a.blurb.toLowerCase().includes(query)
      );
    });
  }, [q, cat]);

  return (
    <div
      className="absolute inset-0 z-[80] flex items-start justify-center bg-ink/50 px-4 pt-20 pb-28 backdrop-blur-sm"
      onClick={closeOverlay}
    >
      <div
        className="win-enter w-full max-w-2xl rounded-[24px] bg-surface/92 p-5 shadow-[var(--shadow-win)] backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 rounded-[14px] bg-elevated px-3 py-2 ring-1 ring-fg/8">
          <Search className="h-4 w-4 text-subtle" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search the machine"
            className="h-9 w-full bg-transparent text-sm text-fg outline-none placeholder:text-subtle"
          />
        </div>
        <div className="mt-4 flex gap-1">
          {CATS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`h-8 rounded-full px-3 text-[12px] font-medium ${
                cat === c.id ? "bg-steel text-steel-fg" : "text-muted hover:bg-fg/8 hover:text-fg"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="os-scroll mt-4 grid max-h-[min(52vh,420px)] grid-cols-3 gap-2 overflow-y-auto sm:grid-cols-4">
          {items.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => openApp(app.id)}
              className="flex flex-col items-center gap-2 rounded-[16px] px-2 py-3 text-center hover:bg-fg/6"
            >
              <AppGlyph appId={app.id} size={48} />
              <span className="text-[12px] font-medium text-fg">{app.name}</span>
            </button>
          ))}
          {items.length === 0 && (
            <p className="col-span-4 py-10 text-center text-sm text-muted">
              Nothing on this machine matches.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
