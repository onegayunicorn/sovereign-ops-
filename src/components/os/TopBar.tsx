import { Battery, Bell, Search, Wifi } from "lucide-react";
import { APP_MAP } from "@/lib/os/apps";
import { formatDate, formatTime, useNow } from "@/lib/os/clock";
import { useOS } from "@/lib/os/store";
import { cn } from "@/lib/utils";
import { Seal } from "./Seal.tsx";

export function TopBar() {
  const now = useNow(1000);
  const windows = useOS((s) => s.windows);
  const overlay = useOS((s) => s.overlay);
  const setOverlay = useOS((s) => s.setOverlay);
  const notifications = useOS((s) => s.notifications);
  const focused = windows
    .filter((w) => !w.minimized)
    .sort((a, b) => b.z - a.z)[0];
  const title = focused ? APP_MAP[focused.appId].name : "Sovereign";
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <header className="absolute inset-x-0 top-0 z-50 flex h-10 items-center justify-between px-3 text-[12px] text-fg">
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          className="flex h-7 items-center gap-1.5 rounded-full px-1.5 text-steel hover:bg-fg/8"
          onClick={() => setOverlay("launcher")}
          aria-label="Open launcher"
        >
          <Seal className="h-4 w-4" />
        </button>
        <span className="truncate font-medium tracking-[-0.01em]">{title}</span>
      </div>
      <button
        type="button"
        className="absolute left-1/2 hidden -translate-x-1/2 rounded-full px-3 py-1 font-medium tracking-[-0.01em] text-fg/90 hover:bg-fg/8 sm:block"
        onClick={() => useOS.getState().openApp("calendar")}
      >
        <span className="tabular-nums">{formatTime(now)}</span>
        <span className="mx-2 text-subtle">·</span>
        <span className="text-muted">{formatDate(now)}</span>
      </button>
      <div className="flex items-center gap-0.5">
        <span className="hidden sm:inline-flex">
          <IconBtn
            label="Search"
            onClick={() => setOverlay("spotlight")}
          >
            <Search className="h-3.5 w-3.5" />
          </IconBtn>
        </span>
        <IconBtn
          label="Control center"
          active={overlay === "control"}
          onClick={() => setOverlay("control")}
        >
          <Wifi className="h-3.5 w-3.5" />
          <Battery className="h-3.5 w-3.5" />
        </IconBtn>
        <IconBtn
          label="Notifications"
          active={overlay === "notifications"}
          onClick={() => setOverlay("notifications")}
        >
          <span className="relative">
            <Bell className="h-3.5 w-3.5" />
            {unread > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-live" />
            )}
          </span>
        </IconBtn>
        <button
          type="button"
          className="ml-1 h-6 w-6 overflow-hidden rounded-full ring-1 ring-fg/15"
          onClick={() => setOverlay("control")}
          aria-label="Operator"
        >
          <img src="/brand/operator.jpg" alt="" className="h-full w-full object-cover" />
        </button>
      </div>
    </header>
  );
}

function IconBtn({
  children,
  onClick,
  label,
  active,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "flex h-7 items-center gap-1.5 rounded-full px-2 text-steel hover:bg-fg/10",
        active && "bg-fg/12 text-fg",
      )}
    >
      {children}
    </button>
  );
}
