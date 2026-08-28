import { useEffect, useMemo, useState } from "react";
import { APPS } from "@/lib/os/apps";
import { FS } from "@/lib/os/fs";
import { useOS } from "@/lib/os/store";
import { AppGlyph } from "./AppGlyph.tsx";

export function Spotlight() {
  const openApp = useOS((s) => s.openApp);
  const closeOverlay = useOS((s) => s.closeOverlay);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    const apps = APPS.filter(
      (a) =>
        !query ||
        a.name.toLowerCase().includes(query) ||
        a.blurb.toLowerCase().includes(query),
    ).map((a) => ({
      key: `app-${a.id}`,
      kind: "App" as const,
      title: a.name,
      sub: a.blurb,
      run: () => openApp(a.id),
      appId: a.id,
    }));
    const files = Object.values(FS)
      .filter(
        (n) =>
          n.kind !== "folder" &&
          (!query || n.name.toLowerCase().includes(query) || n.id.toLowerCase().includes(query)),
      )
      .slice(0, 6)
      .map((n) => ({
        key: n.id,
        kind: "File" as const,
        title: n.name,
        sub: n.id,
        run: () => {
          if (n.kind === "image") openApp("photos", { photoId: n.photoId ?? "" });
          else if (n.kind === "audio") openApp("music");
          else openApp("notes");
        },
        appId: "files" as const,
      }));
    return query ? [...apps, ...files] : apps;
  }, [q, openApp]);

  useEffect(() => setI(0), [q]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setI((v) => Math.min(results.length - 1, v + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setI((v) => Math.max(0, v - 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        results[i]?.run();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [results, i]);

  return (
    <div
      className="absolute inset-0 z-[80] flex items-start justify-center bg-ink/45 px-4 pt-28 backdrop-blur-sm"
      onClick={closeOverlay}
    >
      <div
        className="win-enter w-full max-w-xl overflow-hidden rounded-[20px] bg-surface/94 shadow-[var(--shadow-win)]"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search apps and files"
          className="h-14 w-full bg-transparent px-5 text-[15px] text-fg outline-none placeholder:text-subtle"
        />
        <ul className="os-scroll max-h-80 overflow-y-auto border-t border-line py-1">
          {results.map((r, idx) => (
            <li key={r.key}>
              <button
                type="button"
                onClick={r.run}
                onMouseEnter={() => setI(idx)}
                className={`flex w-full items-center gap-3 px-4 py-2.5 text-left ${
                  idx === i ? "bg-fg/8" : ""
                }`}
              >
                <AppGlyph appId={r.appId} size={28} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-medium text-fg">
                    {r.title}
                  </span>
                  <span className="block truncate text-[11px] text-muted">{r.sub}</span>
                </span>
                <span className="text-[10px] tracking-wider text-subtle uppercase">
                  {r.kind}
                </span>
              </button>
            </li>
          ))}
          {results.length === 0 && (
            <li className="px-4 py-8 text-center text-sm text-muted">No match.</li>
          )}
        </ul>
      </div>
    </div>
  );
}
