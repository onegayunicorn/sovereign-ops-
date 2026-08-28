import { create } from "zustand";
import { APPS, APP_MAP, WALLPAPERS } from "./apps";
import { SEED_NOTIFICATIONS } from "./mail";
import { isMobileViewport, uid } from "./clock";
import type {
  AppId,
  NoteDoc,
  OSNotification,
  OSPhase,
  PersistedOS,
  WindowInst,
} from "./types";

const STORAGE_KEY = "sovereign-os-v1";

const DEFAULT_NOTES: NoteDoc[] = [
  {
    id: "note-charter",
    title: "Charter",
    body: "This machine belongs to the operator. Telemetry is a defect. The network is a guest.",
    updated: "28 Aug 2026",
  },
  {
    id: "note-field",
    title: "Field notes",
    body: "Morning light on the fjord plate is colder than the hall.\nNeed to rotate the vault checksum after the next freeze.",
    updated: "28 Aug 2026",
  },
];

type Overlay = "none" | "launcher" | "spotlight" | "control" | "notifications";

type OSState = {
  phase: OSPhase;
  windows: WindowInst[];
  zTop: number;
  overlay: Overlay;
  wallpaperId: string;
  volume: number;
  reducedMotion: boolean;
  notes: NoteDoc[];
  activeNoteId: string;
  notifications: OSNotification[];
  readMail: string[];
  contextMenu: { x: number; y: number } | null;
  hydrated: boolean;

  hydrate: () => void;
  persist: () => void;
  finishBoot: () => void;
  unlock: () => void;
  lock: () => void;
  openApp: (appId: AppId, payload?: Record<string, string>) => void;
  closeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  toggleMaximize: (id: string) => void;
  moveWindow: (id: string, x: number, y: number) => void;
  resizeWindow: (id: string, x: number, y: number, w: number, h: number) => void;
  closeOverlay: () => void;
  setOverlay: (o: Overlay) => void;
  setWallpaper: (id: string) => void;
  setVolume: (n: number) => void;
  setReducedMotion: (v: boolean) => void;
  setActiveNote: (id: string) => void;
  updateNote: (id: string, patch: Partial<NoteDoc>) => void;
  addNote: () => void;
  markMailRead: (id: string) => void;
  dismissNotification: (id: string) => void;
  clearNotifications: () => void;
  setContextMenu: (pos: { x: number; y: number } | null) => void;
};

function loadPersisted(): Partial<PersistedOS> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as PersistedOS;
  } catch {
    return {};
  }
}

function cascadeOrigin(count: number) {
  const mobile = isMobileViewport();
  if (mobile) return { x: 0, y: 40 };
  return { x: 72 + (count % 6) * 28, y: 64 + (count % 6) * 24 };
}

export const useOS = create<OSState>((set, get) => ({
  phase: "boot",
  windows: [],
  zTop: 10,
  overlay: "none",
  wallpaperId: "fjord",
  volume: 0.7,
  reducedMotion: false,
  notes: DEFAULT_NOTES,
  activeNoteId: DEFAULT_NOTES[0].id,
  notifications: SEED_NOTIFICATIONS,
  readMail: [],
  contextMenu: null,
  hydrated: false,

  hydrate: () => {
    if (get().hydrated) return;
    const p = loadPersisted();
    const bootDone =
      typeof sessionStorage !== "undefined" && sessionStorage.getItem("sovereign-booted") === "1";
    set({
      wallpaperId: p.wallpaperId ?? "fjord",
      volume: p.volume ?? 0.7,
      reducedMotion: p.reducedMotion ?? false,
      notes: p.notes?.length ? p.notes : DEFAULT_NOTES,
      activeNoteId: (p.notes?.[0]?.id ?? DEFAULT_NOTES[0].id) as string,
      readMail: p.readMail ?? [],
      phase: bootDone ? "lock" : "boot",
      hydrated: true,
    });
  },

  persist: () => {
    if (typeof window === "undefined") return;
    const s = get();
    const data: PersistedOS = {
      wallpaperId: s.wallpaperId,
      volume: s.volume,
      reducedMotion: s.reducedMotion,
      notes: s.notes,
      readMail: s.readMail,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },

  finishBoot: () => {
    sessionStorage.setItem("sovereign-booted", "1");
    set({ phase: "lock" });
  },

  unlock: () => set({ phase: "desktop", overlay: "none" }),

  lock: () =>
    set({
      phase: "lock",
      overlay: "none",
      windows: get().windows.map((w) => ({ ...w, minimized: true })),
    }),

  openApp: (appId, payload) => {
    const app = APP_MAP[appId];
    if (!app) return;
    const existing = get().windows.find((w) => w.appId === appId);
    if (existing) {
      const z = get().zTop + 1;
      set({
        zTop: z,
        overlay: "none",
        windows: get().windows.map((w) =>
          w.id === existing.id
            ? { ...w, minimized: false, z, payload: payload ?? w.payload }
            : w,
        ),
      });
      return;
    }
    const z = get().zTop + 1;
    const mobile = isMobileViewport();
    const origin = cascadeOrigin(get().windows.length);
    const vw = typeof window === "undefined" ? 1200 : window.innerWidth;
    const vh = typeof window === "undefined" ? 800 : window.innerHeight;
    const w = mobile ? vw : Math.min(app.defaultSize.w, vw - 24);
    const h = mobile ? vh - 40 - 84 : Math.min(app.defaultSize.h, vh - 140);
    const inst: WindowInst = {
      id: uid("win"),
      appId,
      title: app.name,
      x: origin.x,
      y: origin.y,
      w,
      h,
      z,
      minimized: false,
      maximized: mobile,
      payload,
    };
    set({
      zTop: z,
      overlay: "none",
      windows: [...get().windows, inst],
    });
  },

  closeWindow: (id) =>
    set({ windows: get().windows.filter((w) => w.id !== id) }),

  focusWindow: (id) => {
    const z = get().zTop + 1;
    set({
      zTop: z,
      overlay: "none",
      windows: get().windows.map((w) => (w.id === id ? { ...w, z, minimized: false } : w)),
    });
  },

  minimizeWindow: (id) =>
    set({
      windows: get().windows.map((w) => (w.id === id ? { ...w, minimized: true } : w)),
    }),

  toggleMaximize: (id) =>
    set({
      windows: get().windows.map((w) => {
        if (w.id !== id) return w;
        if (w.maximized) {
          const r = w.restore ?? { x: 80, y: 64, w: 720, h: 480 };
          return { ...w, maximized: false, ...r, restore: undefined };
        }
        return {
          ...w,
          maximized: true,
          restore: { x: w.x, y: w.y, w: w.w, h: w.h },
        };
      }),
    }),

  moveWindow: (id, x, y) =>
    set({
      windows: get().windows.map((w) => (w.id === id ? { ...w, x, y } : w)),
    }),

  resizeWindow: (id, x, y, w, h) =>
    set({
      windows: get().windows.map((win) =>
        win.id === id ? { ...win, x, y, w, h } : win,
      ),
    }),

  closeOverlay: () => set({ overlay: "none", contextMenu: null }),
  setOverlay: (o) =>
    set({ overlay: get().overlay === o ? "none" : o, contextMenu: null }),
  setWallpaper: (id) => {
    if (!WALLPAPERS.some((w) => w.id === id)) return;
    set({ wallpaperId: id });
    get().persist();
  },
  setVolume: (n) => {
    set({ volume: Math.min(1, Math.max(0, n)) });
    get().persist();
  },
  setReducedMotion: (v) => {
    set({ reducedMotion: v });
    get().persist();
  },
  setActiveNote: (id) => set({ activeNoteId: id }),
  updateNote: (id, patch) => {
    set({
      notes: get().notes.map((n) => (n.id === id ? { ...n, ...patch } : n)),
    });
    get().persist();
  },
  addNote: () => {
    const n: NoteDoc = {
      id: uid("note"),
      title: "Untitled",
      body: "",
      updated: new Date().toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };
    set({ notes: [n, ...get().notes], activeNoteId: n.id });
    get().persist();
  },
  markMailRead: (id) => {
    if (get().readMail.includes(id)) return;
    set({ readMail: [...get().readMail, id] });
    get().persist();
  },
  dismissNotification: (id) =>
    set({ notifications: get().notifications.filter((n) => n.id !== id) }),
  clearNotifications: () => set({ notifications: [] }),
  setContextMenu: (pos) => set({ contextMenu: pos, overlay: "none" }),
}));

export const DOCK_APPS = APPS.filter((a) => a.dock);
export const DESKTOP_APPS = APPS.filter((a) => a.desktop);
