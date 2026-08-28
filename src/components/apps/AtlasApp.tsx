import { useState } from "react";
import { cn } from "@/lib/utils";

const PAGES = [
  {
    id: "overview",
    title: "Overview",
    body: `Sovereign is a personal operating environment. The compositor, vault, stations, and files all live on this machine. There is no account, no cloud folder, and no silent update channel.

The meridian seal is the mark of a verified local boot. If the seal cannot be drawn, the session does not start.`,
  },
  {
    id: "charter",
    title: "Charter",
    body: `I. Ownership — this machine belongs to the operator.
II. Silence — telemetry is off. Diagnostics stay on disk.
III. Memory — files, notes, and keys persist locally.
IV. Consent — every outbound packet is an explicit act.
V. Audit — the vault ledger is append-only.
VI. Repair — the operator may inspect, halt, or wipe any process.`,
  },
  {
    id: "desktop",
    title: "Desktop",
    body: `Drag windows from the title bar. Double-click to fill the display. The dock launches; a steel dot means the app is running.

Ctrl or ⌘ Space opens Spotlight. Right-click the wallpaper for a short menu. Ctrl or ⌘ L locks the session.

On a phone, apps fill the screen. Tap an icon once.`,
  },
  {
    id: "stations",
    title: "Stations",
    body: `Fjord, Hall, and Ridge are synthesised in the audio graph of this browser. Nothing is streamed, encoded, or licensed from elsewhere.

Volume lives in Settings and in Control Center.`,
  },
  {
    id: "vault",
    title: "Vault",
    body: `Identity is a local ed25519 plate. The operator key is not exported. Ledger head 9f3a…c21e is a display of the append-only log — a story the machine tells about itself, not a network proof.`,
  },
];

export function AtlasApp() {
  const [id, setId] = useState(PAGES[0].id);
  const page = PAGES.find((p) => p.id === id) ?? PAGES[0];

  return (
    <div className="flex h-full min-h-0">
      <aside className="w-40 shrink-0 border-r border-line bg-elevated/50 p-2">
        {PAGES.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setId(p.id)}
            className={cn(
              "mb-0.5 flex h-9 w-full items-center rounded-[8px] px-2.5 text-left text-[12.5px]",
              p.id === id ? "bg-fg/8 text-fg" : "text-muted hover:bg-fg/6 hover:text-fg",
            )}
          >
            {p.title}
          </button>
        ))}
      </aside>
      <article className="os-scroll min-w-0 flex-1 overflow-auto p-6">
        <p className="text-[11px] tracking-[0.18em] text-subtle uppercase">Atlas</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em]">{page.title}</h2>
        <pre className="mt-5 font-sans text-[14px] leading-relaxed whitespace-pre-wrap text-muted">
          {page.body}
        </pre>
      </article>
    </div>
  );
}
