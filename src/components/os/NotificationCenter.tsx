import { useOS } from "@/lib/os/store";
import { AppGlyph } from "./AppGlyph.tsx";

export function NotificationCenter() {
  const items = useOS((s) => s.notifications);
  const dismiss = useOS((s) => s.dismissNotification);
  const clear = useOS((s) => s.clearNotifications);
  const closeOverlay = useOS((s) => s.closeOverlay);
  const openApp = useOS((s) => s.openApp);

  return (
    <div className="absolute inset-0 z-[80]" onClick={closeOverlay}>
      <div
        className="win-enter absolute top-12 right-3 flex w-[340px] flex-col rounded-[22px] bg-surface/94 shadow-[var(--shadow-win)] backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <p className="text-[12px] font-medium tracking-[0.16em] text-muted uppercase">
            Notices
          </p>
          {items.length > 0 && (
            <button
              type="button"
              className="text-[12px] text-steel hover:text-fg"
              onClick={clear}
            >
              Clear
            </button>
          )}
        </div>
        <ul className="os-scroll max-h-[60vh] overflow-y-auto px-2 pb-3">
          {items.length === 0 && (
            <li className="px-3 py-10 text-center text-sm text-muted">Quiet.</li>
          )}
          {items.map((n) => (
            <li key={n.id}>
              <button
                type="button"
                className="mb-1 flex w-full items-start gap-3 rounded-[14px] px-3 py-3 text-left hover:bg-fg/6"
                onClick={() => {
                  if (n.appId) openApp(n.appId);
                  dismiss(n.id);
                }}
              >
                {n.appId ? (
                  <AppGlyph appId={n.appId} size={28} />
                ) : (
                  <span className="h-7 w-7" />
                )}
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="text-[13px] font-medium text-fg">{n.title}</span>
                    <span className="font-mono text-[10px] text-subtle tabular-nums">
                      {n.time}
                    </span>
                  </span>
                  <span className="mt-0.5 block text-[12px] leading-snug text-muted">
                    {n.body}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
