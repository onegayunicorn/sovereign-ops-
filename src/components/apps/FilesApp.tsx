import { useMemo, useState } from "react";
import {
  ChevronRight,
  FileText,
  Folder,
  Image as ImageIcon,
  Music2,
} from "lucide-react";
import { childrenOf, nodeAt, SIDEBAR_ROOTS } from "@/lib/os/fs";
import { useOS } from "@/lib/os/store";
import type { FSNode } from "@/lib/os/types";
import { cn } from "@/lib/utils";

export function FilesApp() {
  const [path, setPath] = useState("/Home");
  const node = nodeAt(path);
  const items = childrenOf(path);
  const crumbs = useMemo(() => {
    const parts = path.split("/").filter(Boolean);
    const acc: { label: string; p: string }[] = [{ label: "Sovereign", p: "/" }];
    let cur = "";
    for (const part of parts) {
      cur += `/${part}`;
      acc.push({ label: part, p: cur });
    }
    return acc;
  }, [path]);

  const openNode = (n: FSNode) => {
    if (n.kind === "folder") {
      setPath(n.id);
      return;
    }
    const os = useOS.getState();
    if (n.kind === "image") os.openApp("photos", { photoId: n.photoId ?? "" });
    else if (n.kind === "audio") os.openApp("music");
    else os.openApp("notes");
  };

  return (
    <div className="flex h-full min-h-0">
      <aside className="hidden w-44 shrink-0 border-r border-line bg-elevated/60 p-2 sm:block">
        {SIDEBAR_ROOTS.map((r) => (
          <button
            key={r.path}
            type="button"
            onClick={() => setPath(r.path)}
            className={cn(
              "flex h-8 w-full items-center rounded-[8px] px-2 text-left text-[12px]",
              path === r.path || path.startsWith(`${r.path}/`)
                ? "bg-fg/8 text-fg"
                : "text-muted hover:bg-fg/6 hover:text-fg",
            )}
          >
            {r.label}
          </button>
        ))}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-10 items-center gap-1 overflow-x-auto border-b border-line px-3 text-[12px] text-muted">
          {crumbs.map((c, i) => (
            <span key={c.p} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="h-3 w-3 text-subtle" />}
              <button
                type="button"
                className="hover:text-fg"
                onClick={() => setPath(c.p)}
              >
                {c.label}
              </button>
            </span>
          ))}
        </div>
        <div className="os-scroll flex-1 overflow-auto p-3">
          {items.length === 0 && (
            <p className="px-2 py-10 text-center text-sm text-muted">Empty folder.</p>
          )}
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((n) => (
              <li key={n.id}>
                <button
                  type="button"
                  onDoubleClick={() => openNode(n)}
                  onClick={() => {
                    if (window.innerWidth < 720) openNode(n);
                  }}
                  className="flex w-full items-center gap-3 rounded-[12px] px-2 py-2 text-left hover:bg-fg/6"
                >
                  <KindIcon n={n} />
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] text-fg">{n.name}</span>
                    <span className="block font-mono text-[10px] text-subtle">
                      {n.size ?? n.kind} · {n.modified}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex h-8 items-center justify-between border-t border-line px-3 font-mono text-[10px] text-subtle">
          <span>{node?.id}</span>
          <span>{items.length} items</span>
        </div>
      </div>
    </div>
  );
}

function KindIcon({ n }: { n: FSNode }) {
  const cls = "h-8 w-8 shrink-0 rounded-[8px] bg-panel p-1.5 text-steel";
  if (n.kind === "folder") return <Folder className={cls} strokeWidth={1.6} />;
  if (n.kind === "image") return <ImageIcon className={cls} strokeWidth={1.6} />;
  if (n.kind === "audio") return <Music2 className={cls} strokeWidth={1.6} />;
  return <FileText className={cls} strokeWidth={1.6} />;
}
