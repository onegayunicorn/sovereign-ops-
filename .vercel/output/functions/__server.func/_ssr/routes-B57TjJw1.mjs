import { i as __toESM } from "../_runtime.mjs";
import { L as require_react, v as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as Battery, C as Compass, D as Calculator, E as CalendarDays, O as Bluetooth, S as FileText, T as ChevronLeft, _ as Lock, a as StickyNote, b as Image, c as Settings2, d as Play, f as Pause, g as Mail, h as Minus, j as Activity, k as Bell, l as Search, m as Moon, n as Wifi, o as Square, p as Music2, r as Volume2, s as SquareTerminal, t as X, u as Plus, v as LayoutGrid, w as ChevronRight, x as Folder, y as Images } from "../_libs/lucide-react.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { a as ResponsiveContainer, i as Area, n as YAxis, o as Tooltip, r as XAxis, t as AreaChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-B57TjJw1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var WALLPAPERS = [
	{
		id: "fjord",
		name: "Fjord",
		src: "/wallpapers/fjord.jpg",
		credit: "Meridian Survey"
	},
	{
		id: "hall",
		name: "Hall",
		src: "/wallpapers/hall.jpg",
		credit: "Foundry Archive"
	},
	{
		id: "ridge",
		name: "Ridge",
		src: "/wallpapers/ridge.jpg",
		credit: "Northern Line"
	},
	{
		id: "archive",
		name: "Archive",
		src: "/wallpapers/archive.jpg",
		credit: "Stacks, Level 4"
	}
];
var APPS = [
	{
		id: "files",
		name: "Files",
		blurb: "Local archive, nothing leaves the machine.",
		icon: Folder,
		category: "system",
		dock: true,
		desktop: true,
		defaultSize: {
			w: 860,
			h: 560
		},
		minSize: {
			w: 520,
			h: 360
		}
	},
	{
		id: "atlas",
		name: "Atlas",
		blurb: "The internal record of this system.",
		icon: Compass,
		category: "system",
		dock: true,
		desktop: true,
		defaultSize: {
			w: 840,
			h: 600
		},
		minSize: {
			w: 480,
			h: 360
		}
	},
	{
		id: "mail",
		name: "Mail",
		blurb: "Local envelopes. No remote inbox.",
		icon: Mail,
		category: "connect",
		dock: true,
		defaultSize: {
			w: 920,
			h: 600
		},
		minSize: {
			w: 560,
			h: 400
		}
	},
	{
		id: "photos",
		name: "Photos",
		blurb: "Plates from the survey.",
		icon: Images,
		category: "media",
		dock: true,
		desktop: true,
		defaultSize: {
			w: 900,
			h: 580
		},
		minSize: {
			w: 480,
			h: 360
		}
	},
	{
		id: "music",
		name: "Stations",
		blurb: "On-device drones. Nothing streamed.",
		icon: Music2,
		category: "media",
		dock: true,
		defaultSize: {
			w: 420,
			h: 560
		},
		minSize: {
			w: 340,
			h: 440
		}
	},
	{
		id: "notes",
		name: "Notes",
		blurb: "Field notes, kept on this disk.",
		icon: StickyNote,
		category: "create",
		dock: true,
		defaultSize: {
			w: 680,
			h: 500
		},
		minSize: {
			w: 400,
			h: 320
		}
	},
	{
		id: "terminal",
		name: "Terminal",
		blurb: "A prompt on your own metal.",
		icon: SquareTerminal,
		category: "system",
		dock: true,
		defaultSize: {
			w: 720,
			h: 440
		},
		minSize: {
			w: 420,
			h: 280
		}
	},
	{
		id: "vault",
		name: "Vault",
		blurb: "Identity, keys, and the charter seal.",
		icon: Lock,
		category: "system",
		dock: true,
		desktop: true,
		defaultSize: {
			w: 720,
			h: 540
		},
		minSize: {
			w: 440,
			h: 400
		}
	},
	{
		id: "settings",
		name: "Settings",
		blurb: "Wallpaper, sound, motion, about.",
		icon: Settings2,
		category: "system",
		dock: true,
		defaultSize: {
			w: 760,
			h: 540
		},
		minSize: {
			w: 480,
			h: 400
		}
	},
	{
		id: "calendar",
		name: "Calendar",
		blurb: "A quiet month.",
		icon: CalendarDays,
		category: "create",
		defaultSize: {
			w: 780,
			h: 560
		},
		minSize: {
			w: 480,
			h: 400
		}
	},
	{
		id: "monitor",
		name: "Monitor",
		blurb: "Heat, memory, and the live line.",
		icon: Activity,
		category: "system",
		defaultSize: {
			w: 820,
			h: 520
		},
		minSize: {
			w: 520,
			h: 360
		}
	},
	{
		id: "calculator",
		name: "Calculator",
		blurb: "Plain arithmetic.",
		icon: Calculator,
		category: "create",
		defaultSize: {
			w: 320,
			h: 480
		},
		minSize: {
			w: 280,
			h: 420
		}
	}
];
var APP_MAP = Object.fromEntries(APPS.map((a) => [a.id, a]));
function getApp(id) {
	return APP_MAP[id];
}
var MAIL = [
	{
		id: "m1",
		from: "seal@meridian",
		fromName: "Meridian Seal",
		subject: "Charter in force",
		preview: "Edition 1.0 is sealed. Telemetry remains a defect.",
		time: "08:12",
		unread: true,
		tag: "charter",
		body: `Operator,

The charter is in force on this machine. No remote account can override it.

If a process phones home, treat it as a fault. The vault ledger will show the attempt.

— Meridian`
	},
	{
		id: "m2",
		from: "vault@local",
		fromName: "Vault",
		subject: "Checksum rotated",
		preview: "Nightly rotation completed. Operator key untouched.",
		time: "06:40",
		unread: true,
		tag: "vault",
		body: `Nightly rotation completed.

Head: 9f3a…c21e
Entries: 1,842
Operator key: untouched (as required)

No outbound packets.`
	},
	{
		id: "m3",
		from: "compositor@local",
		fromName: "Compositor",
		subject: "Stations synthesizer ready",
		preview: "Three drones are local. Nothing is streamed.",
		time: "Yesterday",
		unread: false,
		tag: "system",
		body: `Fjord, Hall, and Ridge are synthesised on-device.

There is no catalogue, no account, and no encoder talking to a network.

Open Stations from the dock.`
	},
	{
		id: "m4",
		from: "atlas@local",
		fromName: "Atlas",
		subject: "Survey plates filed",
		preview: "Fjord, Hall, Ridge, Archive — plus three field stills.",
		time: "Tue",
		unread: false,
		tag: "system",
		body: `Seven plates are in Pictures.

The fjord plate is the default lock. You can change it in Settings without leaving the machine.`
	},
	{
		id: "m5",
		from: "operator@meridian",
		fromName: "You",
		subject: "Do not sync the key",
		preview: "A note to future-me. The key stays in Vault/keys.",
		time: "Mon",
		unread: false,
		tag: "personal",
		body: `If you are reading this after a restore: the operator key is not in any cloud, and it should not be.

Restore from disk. Not from a vendor.`
	}
];
var SEED_NOTIFICATIONS = [{
	id: "n1",
	title: "Vault",
	body: "Checksum rotated. Operator key untouched.",
	time: "06:40",
	appId: "vault",
	read: false
}, {
	id: "n2",
	title: "Charter",
	body: "Edition 1.0 is sealed on this machine.",
	time: "08:12",
	appId: "atlas",
	read: false
}];
function useNow(ms = 1e3) {
	const [now, setNow] = (0, import_react.useState)(() => /* @__PURE__ */ new Date());
	(0, import_react.useEffect)(() => {
		const t = setInterval(() => setNow(/* @__PURE__ */ new Date()), ms);
		return () => clearInterval(t);
	}, [ms]);
	return now;
}
function formatTime(d, withSeconds = false) {
	return d.toLocaleTimeString(void 0, {
		hour: "numeric",
		minute: "2-digit",
		second: withSeconds ? "2-digit" : void 0
	});
}
function formatDate(d, long = false) {
	return d.toLocaleDateString(void 0, {
		weekday: long ? "long" : "short",
		month: long ? "long" : "short",
		day: "numeric"
	});
}
function uid(prefix = "id") {
	return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}
function isMobileViewport() {
	if (typeof window === "undefined") return false;
	return window.innerWidth < 720;
}
function useMobile() {
	const [mobile, setMobile] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const apply = () => setMobile(window.innerWidth < 720);
		apply();
		window.addEventListener("resize", apply);
		return () => window.removeEventListener("resize", apply);
	}, []);
	return mobile;
}
var STORAGE_KEY = "sovereign-os-v1";
var DEFAULT_NOTES = [{
	id: "note-charter",
	title: "Charter",
	body: "This machine belongs to the operator. Telemetry is a defect. The network is a guest.",
	updated: "28 Aug 2026"
}, {
	id: "note-field",
	title: "Field notes",
	body: "Morning light on the fjord plate is colder than the hall.\nNeed to rotate the vault checksum after the next freeze.",
	updated: "28 Aug 2026"
}];
function loadPersisted() {
	if (typeof window === "undefined") return {};
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return {};
		return JSON.parse(raw);
	} catch {
		return {};
	}
}
function cascadeOrigin(count) {
	if (isMobileViewport()) return {
		x: 0,
		y: 40
	};
	return {
		x: 72 + count % 6 * 28,
		y: 64 + count % 6 * 24
	};
}
var useOS = create((set, get) => ({
	phase: "boot",
	windows: [],
	zTop: 10,
	overlay: "none",
	wallpaperId: "fjord",
	volume: .7,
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
		const bootDone = typeof sessionStorage !== "undefined" && sessionStorage.getItem("sovereign-booted") === "1";
		set({
			wallpaperId: p.wallpaperId ?? "fjord",
			volume: p.volume ?? .7,
			reducedMotion: p.reducedMotion ?? false,
			notes: p.notes?.length ? p.notes : DEFAULT_NOTES,
			activeNoteId: p.notes?.[0]?.id ?? DEFAULT_NOTES[0].id,
			readMail: p.readMail ?? [],
			phase: bootDone ? "lock" : "boot",
			hydrated: true
		});
	},
	persist: () => {
		if (typeof window === "undefined") return;
		const s = get();
		const data = {
			wallpaperId: s.wallpaperId,
			volume: s.volume,
			reducedMotion: s.reducedMotion,
			notes: s.notes,
			readMail: s.readMail
		};
		localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
	},
	finishBoot: () => {
		sessionStorage.setItem("sovereign-booted", "1");
		set({ phase: "lock" });
	},
	unlock: () => set({
		phase: "desktop",
		overlay: "none"
	}),
	lock: () => set({
		phase: "lock",
		overlay: "none",
		windows: get().windows.map((w) => ({
			...w,
			minimized: true
		}))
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
				windows: get().windows.map((w) => w.id === existing.id ? {
					...w,
					minimized: false,
					z,
					payload: payload ?? w.payload
				} : w)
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
		const inst = {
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
			payload
		};
		set({
			zTop: z,
			overlay: "none",
			windows: [...get().windows, inst]
		});
	},
	closeWindow: (id) => set({ windows: get().windows.filter((w) => w.id !== id) }),
	focusWindow: (id) => {
		const z = get().zTop + 1;
		set({
			zTop: z,
			overlay: "none",
			windows: get().windows.map((w) => w.id === id ? {
				...w,
				z,
				minimized: false
			} : w)
		});
	},
	minimizeWindow: (id) => set({ windows: get().windows.map((w) => w.id === id ? {
		...w,
		minimized: true
	} : w) }),
	toggleMaximize: (id) => set({ windows: get().windows.map((w) => {
		if (w.id !== id) return w;
		if (w.maximized) {
			const r = w.restore ?? {
				x: 80,
				y: 64,
				w: 720,
				h: 480
			};
			return {
				...w,
				maximized: false,
				...r,
				restore: void 0
			};
		}
		return {
			...w,
			maximized: true,
			restore: {
				x: w.x,
				y: w.y,
				w: w.w,
				h: w.h
			}
		};
	}) }),
	moveWindow: (id, x, y) => set({ windows: get().windows.map((w) => w.id === id ? {
		...w,
		x,
		y
	} : w) }),
	resizeWindow: (id, x, y, w, h) => set({ windows: get().windows.map((win) => win.id === id ? {
		...win,
		x,
		y,
		w,
		h
	} : win) }),
	closeOverlay: () => set({
		overlay: "none",
		contextMenu: null
	}),
	setOverlay: (o) => set({
		overlay: get().overlay === o ? "none" : o,
		contextMenu: null
	}),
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
		set({ notes: get().notes.map((n) => n.id === id ? {
			...n,
			...patch
		} : n) });
		get().persist();
	},
	addNote: () => {
		const n = {
			id: uid("note"),
			title: "Untitled",
			body: "",
			updated: (/* @__PURE__ */ new Date()).toLocaleDateString(void 0, {
				day: "numeric",
				month: "short",
				year: "numeric"
			})
		};
		set({
			notes: [n, ...get().notes],
			activeNoteId: n.id
		});
		get().persist();
	},
	markMailRead: (id) => {
		if (get().readMail.includes(id)) return;
		set({ readMail: [...get().readMail, id] });
		get().persist();
	},
	dismissNotification: (id) => set({ notifications: get().notifications.filter((n) => n.id !== id) }),
	clearNotifications: () => set({ notifications: [] }),
	setContextMenu: (pos) => set({
		contextMenu: pos,
		overlay: "none"
	})
}));
var DOCK_APPS = APPS.filter((a) => a.dock);
var DESKTOP_APPS = APPS.filter((a) => a.desktop);
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function Seal({ className, draw = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 64 64",
		className: cn("text-steel", className),
		fill: "none",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "32",
				cy: "32",
				r: "28",
				stroke: "currentColor",
				strokeWidth: "1.4",
				className: draw ? "seal-draw" : void 0
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M32 6v52",
				stroke: "currentColor",
				strokeWidth: "1.4",
				strokeLinecap: "round",
				className: draw ? "seal-draw" : void 0,
				style: draw ? { animationDelay: "120ms" } : void 0
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M10 32c8-16 36-16 44 0",
				stroke: "currentColor",
				strokeWidth: "1.4",
				strokeLinecap: "round",
				className: draw ? "seal-draw" : void 0,
				style: draw ? { animationDelay: "220ms" } : void 0
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M14 40c10-10 26-10 36 0",
				stroke: "currentColor",
				strokeWidth: "1.4",
				strokeLinecap: "round",
				className: draw ? "seal-draw" : void 0,
				style: draw ? { animationDelay: "320ms" } : void 0
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "32",
				cy: "32",
				r: "2.6",
				fill: "currentColor"
			})
		]
	});
}
var LINES = [
	"meridian seal verified",
	"vault mounted · local only",
	"compositor online",
	"telemetry → /dev/null"
];
function BootScreen() {
	const finishBoot = useOS((s) => s.finishBoot);
	const reduced = useOS((s) => s.reducedMotion);
	const [step, setStep] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (reduced) {
			const t = setTimeout(finishBoot, 200);
			return () => clearTimeout(t);
		}
		const timers = [
			setTimeout(() => setStep(1), 400),
			setTimeout(() => setStep(2), 1100),
			setTimeout(() => setStep(3), 1700),
			setTimeout(() => setStep(4), 2300),
			setTimeout(finishBoot, 3100)
		];
		return () => timers.forEach(clearTimeout);
	}, [finishBoot, reduced]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: "os-root os-grain flex flex-col items-center justify-center bg-ink text-fg",
		onClick: finishBoot,
		"aria-label": "Skip boot",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 flex flex-col items-center gap-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Seal, {
					className: "h-20 w-20",
					draw: !reduced
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "boot-rise text-[11px] font-medium tracking-[0.42em] text-muted uppercase",
						style: { animationDelay: "500ms" },
						children: "Sovereign"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "boot-rise mt-3 font-sans text-4xl font-semibold tracking-[-0.04em] text-fg md:text-5xl",
						style: { animationDelay: "700ms" },
						children: "Meridian"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "min-h-24 font-mono text-[11px] tracking-wide text-subtle",
					children: LINES.slice(0, Math.max(0, step - 1)).map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "boot-rise py-0.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-live",
								children: "ok"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mx-2 text-line",
								children: "·"
							}),
							line
						]
					}, line))
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "absolute bottom-8 z-10 text-[11px] tracking-[0.18em] text-subtle uppercase",
			children: "Click to skip"
		})]
	});
}
function ControlCenter() {
	const volume = useOS((s) => s.volume);
	const setVolume = useOS((s) => s.setVolume);
	const reduced = useOS((s) => s.reducedMotion);
	const setReducedMotion = useOS((s) => s.setReducedMotion);
	const lock = useOS((s) => s.lock);
	const closeOverlay = useOS((s) => s.closeOverlay);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0 z-[80]",
		onClick: closeOverlay,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "win-enter absolute top-12 right-3 w-[320px] rounded-[22px] bg-surface/94 p-4 shadow-[var(--shadow-win)] backdrop-blur-xl",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
							icon: Wifi,
							label: "Radio",
							value: "Guest",
							on: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
							icon: Bluetooth,
							label: "Near",
							value: "Off"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
							icon: Moon,
							label: "Motion",
							value: reduced ? "Reduced" : "Full",
							on: !reduced,
							onClick: () => setReducedMotion(!reduced)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
							icon: Lock,
							label: "Session",
							value: "Lock",
							onClick: () => {
								closeOverlay();
								lock();
							}
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 rounded-[16px] bg-elevated px-3 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-2 flex items-center gap-2 text-[12px] text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-4 w-4" }), "Stations"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "range",
						min: 0,
						max: 1,
						step: .01,
						value: volume,
						onChange: (e) => setVolume(Number(e.target.value)),
						className: "w-full accent-steel",
						"aria-label": "Volume"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 px-1 font-mono text-[10px] tracking-wide text-subtle",
					children: "operator@meridian · telemetry /dev/null"
				})
			]
		})
	});
}
function Tile({ icon: Icon, label, value, on, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: cn("flex items-center gap-3 rounded-[16px] bg-elevated px-3 py-3 text-left", on && "ring-1 ring-steel/30"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: cn("flex h-8 w-8 items-center justify-center rounded-full", on ? "bg-steel text-steel-fg" : "bg-panel text-muted"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block text-[12px] font-medium text-fg",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block text-[11px] text-muted",
			children: value
		})] })]
	});
}
function ContextMenu({ x, y }) {
	const openApp = useOS((s) => s.openApp);
	const setOverlay = useOS((s) => s.setOverlay);
	const setWallpaper = useOS((s) => s.setWallpaper);
	const wallpaperId = useOS((s) => s.wallpaperId);
	const close = () => useOS.getState().setContextMenu(null);
	const left = Math.min(x, (typeof window === "undefined" ? 800 : window.innerWidth) - 220);
	const top = Math.min(y, (typeof window === "undefined" ? 600 : window.innerHeight) - 280);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute z-[90] w-52 overflow-hidden rounded-[14px] bg-surface/96 py-1.5 shadow-[var(--shadow-win)]",
		style: {
			left,
			top
		},
		onClick: (e) => e.stopPropagation(),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
				label: "New note",
				onClick: () => {
					openApp("notes");
					useOS.getState().addNote();
					close();
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
				label: "Open terminal",
				onClick: () => {
					openApp("terminal");
					close();
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
				label: "Search",
				onClick: () => {
					setOverlay("spotlight");
					close();
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-1 h-px bg-line" }),
			WALLPAPERS.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
				label: w.name,
				active: wallpaperId === w.id,
				onClick: () => {
					setWallpaper(w.id);
					close();
				}
			}, w.id)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-1 h-px bg-line" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
				label: "Settings",
				onClick: () => {
					openApp("settings");
					close();
				}
			})
		]
	});
}
function Item({ label, onClick, active }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: `flex h-8 w-full items-center px-3 text-left text-[12.5px] ${active ? "text-steel" : "text-fg hover:bg-fg/8"}`,
		children: label
	});
}
function AppGlyph({ appId, size = 44, className }) {
	const Icon = getApp(appId).icon;
	const iconSize = Math.round(size * .46);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center justify-center rounded-[22%] bg-elevated text-steel shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-fg)_10%,transparent)]", className),
		style: {
			width: size,
			height: size
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			style: {
				width: iconSize,
				height: iconSize
			},
			strokeWidth: 1.6
		})
	});
}
function DesktopIcons() {
	const openApp = useOS((s) => s.openApp);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute top-14 left-4 z-10 flex flex-col gap-4",
		children: DESKTOP_APPS.map((app) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onDoubleClick: () => openApp(app.id),
			onClick: () => {
				if (window.innerWidth < 720) openApp(app.id);
			},
			className: "flex w-[76px] flex-col items-center gap-1.5 rounded-[14px] px-1 py-1.5 hover:bg-fg/8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGlyph, {
				appId: app.id,
				size: 48
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-center text-[11px] font-medium text-fg drop-shadow-[0_1px_4px_rgb(0_0_0_/_0.8)]",
				children: app.name
			})]
		}, app.id))
	});
}
var MOBILE_DOCK = [
	"files",
	"mail",
	"photos",
	"notes",
	"terminal"
];
function Dock() {
	const windows = useOS((s) => s.windows);
	const openApp = useOS((s) => s.openApp);
	const setOverlay = useOS((s) => s.setOverlay);
	const overlay = useOS((s) => s.overlay);
	const mobile = useMobile();
	const row = (0, import_react.useRef)(null);
	const [hover, setHover] = (0, import_react.useState)(null);
	const running = new Set(windows.map((w) => w.appId));
	const apps = mobile ? DOCK_APPS.filter((a) => MOBILE_DOCK.includes(a.id)) : DOCK_APPS;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-none absolute inset-x-0 bottom-0 z-50 flex justify-center pb-[max(10px,env(safe-area-inset-bottom))]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: row,
			className: "pointer-events-auto flex items-end gap-1.5 rounded-[22px] bg-surface/78 px-2 py-2 shadow-[var(--shadow-dock)] backdrop-blur-xl",
			onMouseLeave: () => setHover(null),
			children: [
				apps.map((app, i) => {
					const dist = hover === null ? 99 : Math.abs(hover - i);
					const scale = mobile ? 1 : hover === null ? 1 : Math.max(1, 1.28 - dist * .12);
					const isOn = running.has(app.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						title: app.name,
						"aria-label": app.name,
						onMouseEnter: () => setHover(i),
						onClick: () => openApp(app.id),
						className: "relative flex flex-col items-center",
						style: {
							transform: `translateY(${(1 - scale) * -10}px) scale(${scale})`,
							transition: "transform 150ms cubic-bezier(0.22, 1, 0.36, 1)"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGlyph, {
							appId: app.id,
							size: mobile ? 40 : 48
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("mt-1 h-1 w-1 rounded-full", isOn ? "bg-steel" : "bg-transparent") })]
					}, app.id);
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mx-0.5 mb-3 h-8 w-px bg-fg/12" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					title: "Launcher",
					"aria-label": "Launcher",
					onClick: () => setOverlay("launcher"),
					className: cn("mb-1.5 flex h-12 w-12 items-center justify-center rounded-[22%] bg-panel text-steel shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-fg)_10%,transparent)]", overlay === "launcher" && "bg-fg/12 text-fg"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, {
						className: "h-5 w-5",
						strokeWidth: 1.6
					})
				})
			]
		})
	});
}
var CATS = [
	{
		id: "all",
		label: "All"
	},
	{
		id: "system",
		label: "System"
	},
	{
		id: "create",
		label: "Create"
	},
	{
		id: "connect",
		label: "Connect"
	},
	{
		id: "media",
		label: "Media"
	}
];
function Launcher() {
	const openApp = useOS((s) => s.openApp);
	const closeOverlay = useOS((s) => s.closeOverlay);
	const [q, setQ] = (0, import_react.useState)("");
	const [cat, setCat] = (0, import_react.useState)("all");
	const items = (0, import_react.useMemo)(() => {
		const query = q.trim().toLowerCase();
		return APPS.filter((a) => {
			if (cat !== "all" && a.category !== cat) return false;
			if (!query) return true;
			return a.name.toLowerCase().includes(query) || a.blurb.toLowerCase().includes(query);
		});
	}, [q, cat]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0 z-[80] flex items-start justify-center bg-ink/50 px-4 pt-20 pb-28 backdrop-blur-sm",
		onClick: closeOverlay,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "win-enter w-full max-w-2xl rounded-[24px] bg-surface/92 p-5 shadow-[var(--shadow-win)] backdrop-blur-xl",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 rounded-[14px] bg-elevated px-3 py-2 ring-1 ring-fg/8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-subtle" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						autoFocus: true,
						value: q,
						onChange: (e) => setQ(e.target.value),
						placeholder: "Search the machine",
						className: "h-9 w-full bg-transparent text-sm text-fg outline-none placeholder:text-subtle"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex gap-1",
					children: CATS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setCat(c.id),
						className: `h-8 rounded-full px-3 text-[12px] font-medium ${cat === c.id ? "bg-steel text-steel-fg" : "text-muted hover:bg-fg/8 hover:text-fg"}`,
						children: c.label
					}, c.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "os-scroll mt-4 grid max-h-[min(52vh,420px)] grid-cols-3 gap-2 overflow-y-auto sm:grid-cols-4",
					children: [items.map((app) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => openApp(app.id),
						className: "flex flex-col items-center gap-2 rounded-[16px] px-2 py-3 text-center hover:bg-fg/6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGlyph, {
							appId: app.id,
							size: 48
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[12px] font-medium text-fg",
							children: app.name
						})]
					}, app.id)), items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "col-span-4 py-10 text-center text-sm text-muted",
						children: "Nothing on this machine matches."
					})]
				})
			]
		})
	});
}
function NotificationCenter() {
	const items = useOS((s) => s.notifications);
	const dismiss = useOS((s) => s.dismissNotification);
	const clear = useOS((s) => s.clearNotifications);
	const closeOverlay = useOS((s) => s.closeOverlay);
	const openApp = useOS((s) => s.openApp);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0 z-[80]",
		onClick: closeOverlay,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "win-enter absolute top-12 right-3 flex w-[340px] flex-col rounded-[22px] bg-surface/94 shadow-[var(--shadow-win)] backdrop-blur-xl",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[12px] font-medium tracking-[0.16em] text-muted uppercase",
					children: "Notices"
				}), items.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "text-[12px] text-steel hover:text-fg",
					onClick: clear,
					children: "Clear"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "os-scroll max-h-[60vh] overflow-y-auto px-2 pb-3",
				children: [items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "px-3 py-10 text-center text-sm text-muted",
					children: "Quiet."
				}), items.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "mb-1 flex w-full items-start gap-3 rounded-[14px] px-3 py-3 text-left hover:bg-fg/6",
					onClick: () => {
						if (n.appId) openApp(n.appId);
						dismiss(n.id);
					},
					children: [n.appId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGlyph, {
						appId: n.appId,
						size: 28
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-7 w-7" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-baseline justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[13px] font-medium text-fg",
								children: n.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-[10px] text-subtle tabular-nums",
								children: n.time
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-0.5 block text-[12px] leading-snug text-muted",
							children: n.body
						})]
					})]
				}) }, n.id))]
			})]
		})
	});
}
var D = "28 Aug 2026";
var FS = {
	"/": {
		id: "/",
		name: "Sovereign",
		kind: "folder",
		parent: null,
		modified: D
	},
	"/Home": {
		id: "/Home",
		name: "Home",
		kind: "folder",
		parent: "/",
		modified: D
	},
	"/Home/Documents": {
		id: "/Home/Documents",
		name: "Documents",
		kind: "folder",
		parent: "/Home",
		modified: D
	},
	"/Home/Pictures": {
		id: "/Home/Pictures",
		name: "Pictures",
		kind: "folder",
		parent: "/Home",
		modified: D
	},
	"/Home/Music": {
		id: "/Home/Music",
		name: "Music",
		kind: "folder",
		parent: "/Home",
		modified: D
	},
	"/Home/Downloads": {
		id: "/Home/Downloads",
		name: "Downloads",
		kind: "folder",
		parent: "/Home",
		modified: D
	},
	"/System": {
		id: "/System",
		name: "System",
		kind: "folder",
		parent: "/",
		modified: D
	},
	"/Vault": {
		id: "/Vault",
		name: "Vault",
		kind: "folder",
		parent: "/",
		modified: D
	},
	"/Vault/keys": {
		id: "/Vault/keys",
		name: "keys",
		kind: "folder",
		parent: "/Vault",
		modified: D
	},
	"/Home/Documents/Charter.md": {
		id: "/Home/Documents/Charter.md",
		name: "Charter.md",
		kind: "text",
		parent: "/Home/Documents",
		modified: D,
		size: "4 KB",
		content: `SOVEREIGN CHARTER
Edition 1.0 — Meridian

I. Ownership
This machine belongs to the operator. No remote party holds a key, a log, or a claim.

II. Silence
Telemetry is off. Diagnostics stay on disk. Nothing phones home.

III. Memory
Files, notes, and keys persist locally. The network is a guest, never a landlord.

IV. Consent
Every outbound packet is an explicit act. Background chatter is a defect.

V. Audit
The ledger in Vault is append-only. What the system does, it can show.

VI. Repair
The operator may inspect, halt, or wipe any process. There is no higher account.

Signed, the meridian seal.
`
	},
	"/Home/Documents/Readme.md": {
		id: "/Home/Documents/Readme.md",
		name: "Readme.md",
		kind: "text",
		parent: "/Home/Documents",
		modified: D,
		size: "2 KB",
		content: `Welcome to Sovereign.

This is a personal operating environment. Windows drag. The dock launches. Spotlight (Ctrl/⌘ Space) finds anything.

Try:
- Open Vault and read the identity plate
- Play a station in Music — synthesis happens here, not in a cloud
- Type neofetch in Terminal
- Change the wallpaper in Settings

Your notes are kept on this device.
`
	},
	"/Home/Documents/Field notes.md": {
		id: "/Home/Documents/Field notes.md",
		name: "Field notes.md",
		kind: "text",
		parent: "/Home/Documents",
		modified: D,
		size: "1 KB",
		content: `Field notes — 28 Aug

Morning light on the fjord plate is colder than the hall.
Need to rotate the vault checksum after the next freeze.
Do not sync the operator key. Ever.
`
	},
	"/Home/Pictures/Fjord.jpg": {
		id: "/Home/Pictures/Fjord.jpg",
		name: "Fjord.jpg",
		kind: "image",
		parent: "/Home/Pictures",
		modified: D,
		size: "2.1 MB",
		src: "/wallpapers/fjord.jpg",
		photoId: "fjord"
	},
	"/Home/Pictures/Hall.jpg": {
		id: "/Home/Pictures/Hall.jpg",
		name: "Hall.jpg",
		kind: "image",
		parent: "/Home/Pictures",
		modified: D,
		size: "1.8 MB",
		src: "/wallpapers/hall.jpg",
		photoId: "hall"
	},
	"/Home/Pictures/Ridge.jpg": {
		id: "/Home/Pictures/Ridge.jpg",
		name: "Ridge.jpg",
		kind: "image",
		parent: "/Home/Pictures",
		modified: D,
		size: "2.4 MB",
		src: "/wallpapers/ridge.jpg",
		photoId: "ridge"
	},
	"/Home/Pictures/Archive.jpg": {
		id: "/Home/Pictures/Archive.jpg",
		name: "Archive.jpg",
		kind: "image",
		parent: "/Home/Pictures",
		modified: D,
		size: "1.9 MB",
		src: "/wallpapers/archive.jpg",
		photoId: "archive"
	},
	"/Home/Pictures/Tide.jpg": {
		id: "/Home/Pictures/Tide.jpg",
		name: "Tide.jpg",
		kind: "image",
		parent: "/Home/Pictures",
		modified: D,
		size: "1.6 MB",
		src: "/photos/tide.jpg",
		photoId: "tide"
	},
	"/Home/Pictures/Observatory.jpg": {
		id: "/Home/Pictures/Observatory.jpg",
		name: "Observatory.jpg",
		kind: "image",
		parent: "/Home/Pictures",
		modified: D,
		size: "1.7 MB",
		src: "/photos/observatory.jpg",
		photoId: "observatory"
	},
	"/Home/Pictures/Rain.jpg": {
		id: "/Home/Pictures/Rain.jpg",
		name: "Rain.jpg",
		kind: "image",
		parent: "/Home/Pictures",
		modified: D,
		size: "1.5 MB",
		src: "/photos/rain.jpg",
		photoId: "rain"
	},
	"/Home/Music/Fjord.station": {
		id: "/Home/Music/Fjord.station",
		name: "Fjord.station",
		kind: "audio",
		parent: "/Home/Music",
		modified: D,
		size: "live",
		appId: "music"
	},
	"/Home/Music/Hall.station": {
		id: "/Home/Music/Hall.station",
		name: "Hall.station",
		kind: "audio",
		parent: "/Home/Music",
		modified: D,
		size: "live",
		appId: "music"
	},
	"/Home/Music/Ridge.station": {
		id: "/Home/Music/Ridge.station",
		name: "Ridge.station",
		kind: "audio",
		parent: "/Home/Music",
		modified: D,
		size: "live",
		appId: "music"
	},
	"/System/version": {
		id: "/System/version",
		name: "version",
		kind: "text",
		parent: "/System",
		modified: D,
		size: "48 B",
		content: "Sovereign 1.0.0 (meridian)\nkernel 0.9.4-steel\n"
	},
	"/System/kernel.log": {
		id: "/System/kernel.log",
		name: "kernel.log",
		kind: "text",
		parent: "/System",
		modified: D,
		size: "3 KB",
		content: `[ok] meridian seal verified
[ok] vault unlocked for operator
[ok] compositor online
[ok] telemetry sink: /dev/null
[ok] network: guest, default deny
[ok] stations synthesizer ready
`
	},
	"/System/modules": {
		id: "/System/modules",
		name: "modules",
		kind: "text",
		parent: "/System",
		modified: D,
		size: "1 KB",
		content: `compositor
vault.seal
stations.synth
atlas.record
files.local
net.guest
`
	},
	"/Vault/identity.sig": {
		id: "/Vault/identity.sig",
		name: "identity.sig",
		kind: "text",
		parent: "/Vault",
		modified: D,
		size: "256 B",
		content: `operator@meridian
ed25519: sover1mrdn7k4e8q2w9c5n
issued: 2026-01-12
scope: local
`
	},
	"/Vault/ledger.json": {
		id: "/Vault/ledger.json",
		name: "ledger.json",
		kind: "text",
		parent: "/Vault",
		modified: D,
		size: "2 KB",
		content: `{
  "head": "9f3a…c21e",
  "entries": 1842,
  "last": "boot · seal verified · 28 Aug 2026"
}
`
	},
	"/Vault/keys/operator.pub": {
		id: "/Vault/keys/operator.pub",
		name: "operator.pub",
		kind: "text",
		parent: "/Vault/keys",
		modified: D,
		size: "128 B",
		content: "sover1mrdn7k4e8q2w9c5n · ed25519 · local only\n"
	}
};
function childrenOf(path) {
	return Object.values(FS).filter((n) => n.parent === path).sort((a, b) => {
		if (a.kind === "folder" && b.kind !== "folder") return -1;
		if (a.kind !== "folder" && b.kind === "folder") return 1;
		return a.name.localeCompare(b.name);
	});
}
function resolvePath(cwd, input) {
	if (!input || input === ".") return cwd;
	if (input === "~") return "/Home";
	const raw = input.startsWith("/") ? input : input.startsWith("~/") ? `/Home/${input.slice(2)}` : `${cwd === "/" ? "" : cwd}/${input}`;
	const parts = [];
	for (const p of raw.split("/")) {
		if (!p || p === ".") continue;
		if (p === "..") parts.pop();
		else parts.push(p);
	}
	return parts.length ? `/${parts.join("/")}` : "/";
}
function nodeAt(path) {
	return FS[path];
}
var SIDEBAR_ROOTS = [
	{
		path: "/Home",
		label: "Home"
	},
	{
		path: "/Home/Documents",
		label: "Documents"
	},
	{
		path: "/Home/Pictures",
		label: "Pictures"
	},
	{
		path: "/Home/Music",
		label: "Music"
	},
	{
		path: "/Vault",
		label: "Vault"
	},
	{
		path: "/System",
		label: "System"
	}
];
function Spotlight() {
	const openApp = useOS((s) => s.openApp);
	const closeOverlay = useOS((s) => s.closeOverlay);
	const [q, setQ] = (0, import_react.useState)("");
	const [i, setI] = (0, import_react.useState)(0);
	const results = (0, import_react.useMemo)(() => {
		const query = q.trim().toLowerCase();
		const apps = APPS.filter((a) => !query || a.name.toLowerCase().includes(query) || a.blurb.toLowerCase().includes(query)).map((a) => ({
			key: `app-${a.id}`,
			kind: "App",
			title: a.name,
			sub: a.blurb,
			run: () => openApp(a.id),
			appId: a.id
		}));
		const files = Object.values(FS).filter((n) => n.kind !== "folder" && (!query || n.name.toLowerCase().includes(query) || n.id.toLowerCase().includes(query))).slice(0, 6).map((n) => ({
			key: n.id,
			kind: "File",
			title: n.name,
			sub: n.id,
			run: () => {
				if (n.kind === "image") openApp("photos", { photoId: n.photoId ?? "" });
				else if (n.kind === "audio") openApp("music");
				else openApp("notes");
			},
			appId: "files"
		}));
		return query ? [...apps, ...files] : apps;
	}, [q, openApp]);
	(0, import_react.useEffect)(() => setI(0), [q]);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0 z-[80] flex items-start justify-center bg-ink/45 px-4 pt-28 backdrop-blur-sm",
		onClick: closeOverlay,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "win-enter w-full max-w-xl overflow-hidden rounded-[20px] bg-surface/94 shadow-[var(--shadow-win)]",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				autoFocus: true,
				value: q,
				onChange: (e) => setQ(e.target.value),
				placeholder: "Search apps and files",
				className: "h-14 w-full bg-transparent px-5 text-[15px] text-fg outline-none placeholder:text-subtle"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "os-scroll max-h-80 overflow-y-auto border-t border-line py-1",
				children: [results.map((r, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: r.run,
					onMouseEnter: () => setI(idx),
					className: `flex w-full items-center gap-3 px-4 py-2.5 text-left ${idx === i ? "bg-fg/8" : ""}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGlyph, {
							appId: r.appId,
							size: 28
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate text-[13px] font-medium text-fg",
								children: r.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate text-[11px] text-muted",
								children: r.sub
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] tracking-wider text-subtle uppercase",
							children: r.kind
						})
					]
				}) }, r.key)), results.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "px-4 py-8 text-center text-sm text-muted",
					children: "No match."
				})]
			})]
		})
	});
}
function TopBar() {
	const now = useNow(1e3);
	const windows = useOS((s) => s.windows);
	const overlay = useOS((s) => s.overlay);
	const setOverlay = useOS((s) => s.setOverlay);
	const notifications = useOS((s) => s.notifications);
	const focused = windows.filter((w) => !w.minimized).sort((a, b) => b.z - a.z)[0];
	const title = focused ? APP_MAP[focused.appId].name : "Sovereign";
	const unread = notifications.filter((n) => !n.read).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "absolute inset-x-0 top-0 z-50 flex h-10 items-center justify-between px-3 text-[12px] text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "flex h-7 items-center gap-1.5 rounded-full px-1.5 text-steel hover:bg-fg/8",
					onClick: () => setOverlay("launcher"),
					"aria-label": "Open launcher",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Seal, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate font-medium tracking-[-0.01em]",
					children: title
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "absolute left-1/2 hidden -translate-x-1/2 rounded-full px-3 py-1 font-medium tracking-[-0.01em] text-fg/90 hover:bg-fg/8 sm:block",
				onClick: () => useOS.getState().openApp("calendar"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular-nums",
						children: formatTime(now)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mx-2 text-subtle",
						children: "·"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted",
						children: formatDate(now)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-0.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden sm:inline-flex",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBtn, {
							label: "Search",
							onClick: () => setOverlay("spotlight"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-3.5 w-3.5" })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBtn, {
						label: "Control center",
						active: overlay === "control",
						onClick: () => setOverlay("control"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Battery, { className: "h-3.5 w-3.5" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBtn, {
						label: "Notifications",
						active: overlay === "notifications",
						onClick: () => setOverlay("notifications"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-3.5 w-3.5" }), unread > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-live" })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "ml-1 h-6 w-6 overflow-hidden rounded-full ring-1 ring-fg/15",
						onClick: () => setOverlay("control"),
						"aria-label": "Operator",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/brand/operator.jpg",
							alt: "",
							className: "h-full w-full object-cover"
						})
					})
				]
			})
		]
	});
}
function IconBtn({ children, onClick, label, active }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		onClick,
		className: cn("flex h-7 items-center gap-1.5 rounded-full px-2 text-steel hover:bg-fg/10", active && "bg-fg/12 text-fg"),
		children
	});
}
function Wallpaper({ dim = .28 }) {
	const id = useOS((s) => s.wallpaperId);
	const paper = WALLPAPERS.find((w) => w.id === id) ?? WALLPAPERS[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 overflow-hidden bg-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: paper.src,
			alt: "",
			className: "h-full w-full object-cover",
			draggable: false
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0",
			style: { background: `rgb(7 8 10 / ${dim})` }
		})]
	});
}
var PAGES = [
	{
		id: "overview",
		title: "Overview",
		body: `Sovereign is a personal operating environment. The compositor, vault, stations, and files all live on this machine. There is no account, no cloud folder, and no silent update channel.

The meridian seal is the mark of a verified local boot. If the seal cannot be drawn, the session does not start.`
	},
	{
		id: "charter",
		title: "Charter",
		body: `I. Ownership — this machine belongs to the operator.
II. Silence — telemetry is off. Diagnostics stay on disk.
III. Memory — files, notes, and keys persist locally.
IV. Consent — every outbound packet is an explicit act.
V. Audit — the vault ledger is append-only.
VI. Repair — the operator may inspect, halt, or wipe any process.`
	},
	{
		id: "desktop",
		title: "Desktop",
		body: `Drag windows from the title bar. Double-click to fill the display. The dock launches; a steel dot means the app is running.

Ctrl or ⌘ Space opens Spotlight. Right-click the wallpaper for a short menu. Ctrl or ⌘ L locks the session.

On a phone, apps fill the screen. Tap an icon once.`
	},
	{
		id: "stations",
		title: "Stations",
		body: `Fjord, Hall, and Ridge are synthesised in the audio graph of this browser. Nothing is streamed, encoded, or licensed from elsewhere.

Volume lives in Settings and in Control Center.`
	},
	{
		id: "vault",
		title: "Vault",
		body: `Identity is a local ed25519 plate. The operator key is not exported. Ledger head 9f3a…c21e is a display of the append-only log — a story the machine tells about itself, not a network proof.`
	}
];
function AtlasApp() {
	const [id, setId] = (0, import_react.useState)(PAGES[0].id);
	const page = PAGES.find((p) => p.id === id) ?? PAGES[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
			className: "w-40 shrink-0 border-r border-line bg-elevated/50 p-2",
			children: PAGES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setId(p.id),
				className: cn("mb-0.5 flex h-9 w-full items-center rounded-[8px] px-2.5 text-left text-[12.5px]", p.id === id ? "bg-fg/8 text-fg" : "text-muted hover:bg-fg/6 hover:text-fg"),
				children: p.title
			}, p.id))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "os-scroll min-w-0 flex-1 overflow-auto p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] tracking-[0.18em] text-subtle uppercase",
					children: "Atlas"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 text-2xl font-semibold tracking-[-0.03em]",
					children: page.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "mt-5 font-sans text-[14px] leading-relaxed whitespace-pre-wrap text-muted",
					children: page.body
				})
			]
		})]
	});
}
var KEYS$1 = [
	[
		"C",
		"±",
		"%",
		"÷"
	],
	[
		"7",
		"8",
		"9",
		"×"
	],
	[
		"4",
		"5",
		"6",
		"−"
	],
	[
		"1",
		"2",
		"3",
		"+"
	],
	[
		"0",
		".",
		"="
	]
];
function apply(a, b, op) {
	switch (op) {
		case "+": return a + b;
		case "−": return a - b;
		case "×": return a * b;
		case "÷": return b === 0 ? NaN : a / b;
		default: return b;
	}
}
function CalculatorApp() {
	const [display, setDisplay] = (0, import_react.useState)("0");
	const [acc, setAcc] = (0, import_react.useState)(null);
	const [op, setOp] = (0, import_react.useState)(null);
	const [fresh, setFresh] = (0, import_react.useState)(true);
	const input = (k) => {
		if (k === "C") {
			setDisplay("0");
			setAcc(null);
			setOp(null);
			setFresh(true);
			return;
		}
		if (k === "±") {
			setDisplay((d) => d.startsWith("-") ? d.slice(1) : d === "0" ? d : `-${d}`);
			return;
		}
		if (k === "%") {
			setDisplay((d) => String(Number(d) / 100));
			setFresh(true);
			return;
		}
		if (k === ".") {
			setDisplay((d) => fresh ? "0." : d.includes(".") ? d : `${d}.`);
			setFresh(false);
			return;
		}
		if ("0123456789".includes(k)) {
			setDisplay((d) => fresh || d === "0" ? k : d + k);
			setFresh(false);
			return;
		}
		const n = Number(display);
		if (k === "=") {
			if (op && acc !== null) {
				const r = apply(acc, n, op);
				setDisplay(Number.isFinite(r) ? String(r) : "—");
				setAcc(null);
				setOp(null);
				setFresh(true);
			}
			return;
		}
		if (op && acc !== null && !fresh) {
			const r = apply(acc, n, op);
			setAcc(r);
			setDisplay(Number.isFinite(r) ? String(r) : "—");
		} else setAcc(n);
		setOp(k);
		setFresh(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col bg-ink p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex h-20 items-end justify-end px-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-4xl tracking-tight text-fg tabular-nums",
				children: display.length > 12 ? Number(display).toExponential(6) : display
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid flex-1 grid-cols-4 gap-1.5",
			children: KEYS$1.flat().map((k) => {
				const opKey = "÷×−+=%±".includes(k);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => input(k),
					className: cn("rounded-[12px] text-lg font-medium", k === "0" && "col-span-2", k === "=" ? "bg-steel text-steel-fg" : opKey ? "bg-panel text-steel" : "bg-elevated text-fg"),
					children: k
				}, k);
			})
		})]
	});
}
var EVENTS = {
	"2026-08-28": ["Charter sealed", "Stations synthesizer ready"],
	"2026-08-12": ["Operator key issued"],
	"2026-09-01": ["Vault rotation"],
	"2026-09-04": ["Survey plates review"]
};
function CalendarApp() {
	const [cursor, setCursor] = (0, import_react.useState)(() => new Date(2026, 7, 28));
	const year = cursor.getFullYear();
	const month = cursor.getMonth();
	const label = cursor.toLocaleDateString(void 0, {
		month: "long",
		year: "numeric"
	});
	const cells = (0, import_react.useMemo)(() => {
		const start = (new Date(year, month, 1).getDay() + 6) % 7;
		const days = new Date(year, month + 1, 0).getDate();
		const out = [];
		for (let i = 0; i < start; i++) out.push({
			d: null,
			key: `e${i}`,
			events: []
		});
		for (let d = 1; d <= days; d++) {
			const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
			out.push({
				d,
				key,
				events: EVENTS[key] ?? []
			});
		}
		return out;
	}, [year, month]);
	const selectedKey = "2026-08-28";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0 flex-col p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold tracking-[-0.03em]",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavBtn, {
						label: "Previous month",
						onClick: () => setCursor(new Date(year, month - 1, 1)),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavBtn, {
						label: "Next month",
						onClick: () => setCursor(new Date(year, month + 1, 1)),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid grid-cols-7 gap-1 text-center text-[10px] tracking-[0.14em] text-subtle uppercase",
				children: [
					"Mon",
					"Tue",
					"Wed",
					"Thu",
					"Fri",
					"Sat",
					"Sun"
				].map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "py-1",
					children: d
				}, d))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1 grid min-h-0 flex-1 grid-cols-7 grid-rows-6 gap-1",
				children: cells.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `rounded-[10px] p-1.5 ${c.d ? "bg-elevated/70" : ""} ${c.key === selectedKey ? "ring-1 ring-steel" : ""}`,
					children: c.d && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[11px] tabular-nums text-muted",
						children: c.d
					}), c.events.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 truncate rounded-full bg-panel px-1.5 py-0.5 text-[9px] text-steel",
						children: e
					}, e))] })
				}, c.key))
			})
		]
	});
}
function NavBtn({ children, onClick, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		onClick,
		className: "flex h-8 w-8 items-center justify-center rounded-[8px] text-muted hover:bg-fg/8 hover:text-fg",
		children
	});
}
function FilesApp() {
	const [path, setPath] = (0, import_react.useState)("/Home");
	const node = nodeAt(path);
	const items = childrenOf(path);
	const crumbs = (0, import_react.useMemo)(() => {
		const parts = path.split("/").filter(Boolean);
		const acc = [{
			label: "Sovereign",
			p: "/"
		}];
		let cur = "";
		for (const part of parts) {
			cur += `/${part}`;
			acc.push({
				label: part,
				p: cur
			});
		}
		return acc;
	}, [path]);
	const openNode = (n) => {
		if (n.kind === "folder") {
			setPath(n.id);
			return;
		}
		const os = useOS.getState();
		if (n.kind === "image") os.openApp("photos", { photoId: n.photoId ?? "" });
		else if (n.kind === "audio") os.openApp("music");
		else os.openApp("notes");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
			className: "hidden w-44 shrink-0 border-r border-line bg-elevated/60 p-2 sm:block",
			children: SIDEBAR_ROOTS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setPath(r.path),
				className: cn("flex h-8 w-full items-center rounded-[8px] px-2 text-left text-[12px]", path === r.path || path.startsWith(`${r.path}/`) ? "bg-fg/8 text-fg" : "text-muted hover:bg-fg/6 hover:text-fg"),
				children: r.label
			}, r.path))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 flex-1 flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-10 items-center gap-1 overflow-x-auto border-b border-line px-3 text-[12px] text-muted",
					children: crumbs.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1",
						children: [i > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3 text-subtle" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "hover:text-fg",
							onClick: () => setPath(c.p),
							children: c.label
						})]
					}, c.p))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "os-scroll flex-1 overflow-auto p-3",
					children: [items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-2 py-10 text-center text-sm text-muted",
						children: "Empty folder."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4",
						children: items.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onDoubleClick: () => openNode(n),
							onClick: () => {
								if (window.innerWidth < 720) openNode(n);
							},
							className: "flex w-full items-center gap-3 rounded-[12px] px-2 py-2 text-left hover:bg-fg/6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KindIcon, { n }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-[13px] text-fg",
									children: n.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block font-mono text-[10px] text-subtle",
									children: [
										n.size ?? n.kind,
										" · ",
										n.modified
									]
								})]
							})]
						}) }, n.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex h-8 items-center justify-between border-t border-line px-3 font-mono text-[10px] text-subtle",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: node?.id }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [items.length, " items"] })]
				})
			]
		})]
	});
}
function KindIcon({ n }) {
	const cls = "h-8 w-8 shrink-0 rounded-[8px] bg-panel p-1.5 text-steel";
	if (n.kind === "folder") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, {
		className: cls,
		strokeWidth: 1.6
	});
	if (n.kind === "image") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {
		className: cls,
		strokeWidth: 1.6
	});
	if (n.kind === "audio") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music2, {
		className: cls,
		strokeWidth: 1.6
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
		className: cls,
		strokeWidth: 1.6
	});
}
function MailApp() {
	const readMail = useOS((s) => s.readMail);
	const markMailRead = useOS((s) => s.markMailRead);
	const [id, setId] = (0, import_react.useState)(MAIL[0].id);
	const msg = MAIL.find((m) => m.id === id) ?? MAIL[0];
	const isUnread = (mid, unread) => unread && !readMail.includes(mid);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "w-[44%] min-w-0 border-r border-line sm:w-72",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-3 py-2 text-[11px] tracking-[0.16em] text-subtle uppercase",
				children: "Inbox"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "os-scroll h-[calc(100%-32px)] overflow-auto",
				children: MAIL.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setId(m.id);
						markMailRead(m.id);
					},
					className: cn("flex w-full flex-col gap-0.5 border-b border-line px-3 py-3 text-left", m.id === id ? "bg-fg/8" : "hover:bg-fg/5"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2 text-[12.5px] font-medium text-fg",
								children: [isUnread(m.id, m.unread) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-live" }), m.fromName]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-[10px] text-subtle",
								children: m.time
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate text-[12px] text-fg",
							children: m.subject
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate text-[11px] text-muted",
							children: m.preview
						})
					]
				}) }, m.id))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "os-scroll min-w-0 flex-1 overflow-auto p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] tracking-[0.14em] text-subtle uppercase",
					children: msg.tag
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 text-xl font-semibold tracking-[-0.03em] text-fg",
					children: msg.subject
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-[12px] text-muted",
					children: [
						msg.fromName,
						" · ",
						msg.from,
						" · ",
						msg.time
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "mt-6 font-sans text-[13.5px] leading-relaxed whitespace-pre-wrap text-fg",
					children: msg.body
				})
			]
		})]
	});
}
function seed() {
	const out = [];
	let cpu = 18;
	let mem = 41;
	let net = 8;
	for (let i = 0; i < 24; i++) {
		cpu = Math.max(6, Math.min(72, cpu + (Math.random() - .48) * 10));
		mem = Math.max(32, Math.min(68, mem + (Math.random() - .5) * 4));
		net = Math.max(1, Math.min(40, net + (Math.random() - .45) * 8));
		out.push({
			t: `${i}`,
			cpu: Math.round(cpu),
			mem: Math.round(mem),
			net: Math.round(net)
		});
	}
	return out;
}
function MonitorApp() {
	const [data, setData] = (0, import_react.useState)(seed);
	const last = data[data.length - 1];
	(0, import_react.useEffect)(() => {
		const t = setInterval(() => {
			setData((prev) => {
				const p = prev[prev.length - 1];
				const next = {
					t: String(Number(p.t) + 1),
					cpu: Math.max(6, Math.min(78, p.cpu + (Math.random() - .48) * 8)),
					mem: Math.max(32, Math.min(70, p.mem + (Math.random() - .5) * 3)),
					net: Math.max(1, Math.min(44, p.net + (Math.random() - .45) * 7))
				};
				return [...prev.slice(1), next];
			});
		}, 1200);
		return () => clearInterval(t);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "os-scroll flex h-full flex-col gap-4 overflow-auto p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "CPU",
						value: `${last.cpu.toFixed(0)}%`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Memory",
						value: `${last.mem.toFixed(0)}%`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Radio",
						value: `${last.net.toFixed(0)} kb/s`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-48 flex-1 rounded-[16px] bg-elevated p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-[11px] tracking-[0.16em] text-subtle uppercase",
					children: "Load"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
					width: "100%",
					height: 220,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
						data,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
								id: "cpuFill",
								x1: "0",
								y1: "0",
								x2: "0",
								y2: "1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "var(--color-steel)",
									stopOpacity: .35
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "var(--color-steel)",
									stopOpacity: 0
								})]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								dataKey: "t",
								hide: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
								hide: true,
								domain: [0, 100]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
								background: "var(--color-elevated)",
								border: "1px solid var(--color-line)",
								borderRadius: 10,
								fontSize: 12,
								color: "var(--color-fg)"
							} }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
								type: "monotone",
								dataKey: "cpu",
								stroke: "var(--color-steel)",
								fill: "url(#cpuFill)",
								strokeWidth: 1.5,
								isAnimationActive: false
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
								type: "monotone",
								dataKey: "mem",
								stroke: "var(--color-muted)",
								fill: "none",
								strokeWidth: 1.2,
								isAnimationActive: false
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-[11px] text-subtle",
				children: "compositor · vault.seal · stations.synth · net.guest"
			})
		]
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-[14px] bg-elevated px-3 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-[11px] tracking-[0.14em] text-subtle uppercase",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 font-mono text-xl tabular-nums text-fg",
			children: value
		})]
	});
}
var STATIONS = [
	{
		id: "fjord",
		name: "Fjord",
		blurb: "Low fifth, cold air.",
		freqs: [
			110,
			165,
			220
		]
	},
	{
		id: "hall",
		name: "Hall",
		blurb: "A room tone with a pulse.",
		freqs: [
			98,
			147,
			196,
			294
		]
	},
	{
		id: "ridge",
		name: "Ridge",
		blurb: "Thin wind over stone.",
		freqs: [
			130.8,
			196,
			261.6
		]
	}
];
function MusicApp() {
	const volume = useOS((s) => s.volume);
	const [stationId, setStationId] = (0, import_react.useState)("fjord");
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [levels, setLevels] = (0, import_react.useState)([
		.2,
		.35,
		.15,
		.4,
		.22,
		.3,
		.18,
		.28
	]);
	const audio = (0, import_react.useRef)(null);
	const station = STATIONS.find((s) => s.id === stationId) ?? STATIONS[0];
	const stop = () => {
		const a = audio.current;
		if (!a) return;
		a.osc.forEach((o) => {
			try {
				o.stop();
			} catch {}
		});
		a.ctx.close();
		audio.current = null;
	};
	const start = async (s) => {
		stop();
		const ctx = new AudioContext();
		const master = ctx.createGain();
		master.gain.value = volume * .12;
		master.connect(ctx.destination);
		const osc = [];
		const gains = [];
		s.freqs.forEach((f, i) => {
			const o = ctx.createOscillator();
			const g = ctx.createGain();
			o.type = i === 0 ? "sine" : "triangle";
			o.frequency.value = f;
			g.gain.value = .18 / (i + 1);
			const lfo = ctx.createOscillator();
			const lg = ctx.createGain();
			lfo.frequency.value = .04 + i * .03;
			lg.gain.value = 4 + i;
			lfo.connect(lg);
			lg.connect(o.frequency);
			o.connect(g);
			g.connect(master);
			o.start();
			lfo.start();
			osc.push(o);
			gains.push(g);
		});
		audio.current = {
			ctx,
			master,
			osc,
			gains
		};
		if (ctx.state === "suspended") await ctx.resume();
	};
	(0, import_react.useEffect)(() => {
		if (audio.current) audio.current.master.gain.value = volume * .12;
	}, [volume]);
	(0, import_react.useEffect)(() => {
		return () => stop();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!playing) return;
		const t = setInterval(() => {
			setLevels((prev) => prev.map((v, i) => {
				const n = v + (Math.random() - .5) * .25;
				return Math.max(.08, Math.min(1, n + Math.sin(Date.now() / (400 + i * 90)) * .04));
			}));
		}, 80);
		return () => clearInterval(t);
	}, [playing]);
	const toggle = async () => {
		if (playing) {
			stop();
			setPlaying(false);
			return;
		}
		await start(station);
		setPlaying(true);
	};
	const pick = async (id) => {
		setStationId(id);
		const s = STATIONS.find((x) => x.id === id) ?? STATIONS[0];
		if (playing) await start(s);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] tracking-[0.18em] text-subtle uppercase",
				children: "Stations"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-1 text-2xl font-semibold tracking-[-0.03em]",
				children: station.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-[13px] text-muted",
				children: station.blurb
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex h-24 items-end justify-center gap-1.5",
				children: levels.map((lv, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "w-2 rounded-full bg-steel",
					style: {
						height: `${playing ? 12 + lv * 72 : 10}px`,
						opacity: playing ? .55 + lv * .45 : .25
					}
				}, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => void toggle(),
				className: "mx-auto mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-steel text-steel-fg",
				"aria-label": playing ? "Pause" : "Play",
				children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "ml-0.5 h-5 w-5" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-8 space-y-1",
				children: STATIONS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => void pick(s.id),
					className: cn("flex w-full items-center justify-between rounded-[12px] px-3 py-2.5 text-left", s.id === stationId ? "bg-fg/8" : "hover:bg-fg/5"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-[13px] font-medium text-fg",
						children: s.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-[11px] text-muted",
						children: s.blurb
					})] }), s.id === stationId && playing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-live" })]
				}) }, s.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-auto pt-4 font-mono text-[10px] text-subtle",
				children: "On-device synthesis · no stream"
			})
		]
	});
}
function NotesApp() {
	const notes = useOS((s) => s.notes);
	const activeId = useOS((s) => s.activeNoteId);
	const setActiveNote = useOS((s) => s.setActiveNote);
	const updateNote = useOS((s) => s.updateNote);
	const addNote = useOS((s) => s.addNote);
	const active = notes.find((n) => n.id === activeId) ?? notes[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "w-40 shrink-0 border-r border-line bg-elevated/50 sm:w-48",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[11px] tracking-[0.16em] text-subtle uppercase",
					children: "Notes"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: addNote,
					className: "flex h-7 w-7 items-center justify-center rounded-[8px] text-steel hover:bg-fg/8",
					"aria-label": "New note",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "os-scroll h-[calc(100%-40px)] overflow-auto px-1.5",
				children: notes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setActiveNote(n.id),
					className: cn("mb-0.5 w-full rounded-[10px] px-2.5 py-2 text-left", n.id === active?.id ? "bg-fg/8" : "hover:bg-fg/5"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate text-[12.5px] font-medium text-fg",
						children: n.title || "Untitled"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate text-[10px] text-subtle",
						children: n.updated
					})]
				}) }, n.id))
			})]
		}), active && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 flex-1 flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: active.title,
				onChange: (e) => updateNote(active.id, { title: e.target.value }),
				className: "h-12 border-b border-line bg-transparent px-4 text-[15px] font-medium tracking-[-0.02em] text-fg outline-none"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				value: active.body,
				onChange: (e) => updateNote(active.id, { body: e.target.value }),
				className: "os-scroll min-h-0 flex-1 resize-none bg-transparent px-4 py-3 text-[13.5px] leading-relaxed text-fg outline-none",
				placeholder: "Write on this machine."
			})]
		})]
	});
}
var PLATES = [
	...WALLPAPERS.map((w) => ({
		id: w.id,
		name: w.name,
		src: w.src,
		place: w.credit
	})),
	{
		id: "tide",
		name: "Tide",
		src: "/photos/tide.jpg",
		place: "Night water"
	},
	{
		id: "observatory",
		name: "Observatory",
		src: "/photos/observatory.jpg",
		place: "Dome, open slit"
	},
	{
		id: "rain",
		name: "Rain",
		src: "/photos/rain.jpg",
		place: "Glass, after hours"
	}
];
function PhotosApp({ payload }) {
	const initial = payload?.photoId && PLATES.some((p) => p.id === payload.photoId) ? payload.photoId : PLATES[0].id;
	const [id, setId] = (0, import_react.useState)(initial);
	(0, import_react.useEffect)(() => {
		if (payload?.photoId && PLATES.some((p) => p.id === payload.photoId)) setId(payload.photoId);
	}, [payload?.photoId]);
	const plate = (0, import_react.useMemo)(() => PLATES.find((p) => p.id === id) ?? PLATES[0], [id]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full min-h-0 flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative min-h-0 flex-1 bg-ink",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: plate.src,
				alt: plate.name,
				className: "h-full w-full object-cover"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-fg",
					children: plate.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[12px] text-muted",
					children: plate.place
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "os-scroll flex gap-2 overflow-x-auto border-t border-line bg-elevated p-2",
			children: PLATES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setId(p.id),
				className: `h-14 w-20 shrink-0 overflow-hidden rounded-[8px] ring-1 ${p.id === id ? "ring-steel" : "ring-transparent"}`,
				"aria-label": p.name,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: p.src,
					alt: "",
					className: "h-full w-full object-cover"
				})
			}, p.id))
		})]
	});
}
function SettingsApp() {
	const wallpaperId = useOS((s) => s.wallpaperId);
	const setWallpaper = useOS((s) => s.setWallpaper);
	const volume = useOS((s) => s.volume);
	const setVolume = useOS((s) => s.setVolume);
	const reduced = useOS((s) => s.reducedMotion);
	const setReducedMotion = useOS((s) => s.setReducedMotion);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "os-scroll h-full overflow-auto p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold tracking-[-0.03em]",
				children: "Settings"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-[13px] text-muted",
				children: "Local only. Nothing is synced."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-[11px] font-medium tracking-[0.16em] text-subtle uppercase",
					children: "Wallpaper"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid grid-cols-2 gap-3",
					children: WALLPAPERS.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setWallpaper(w.id),
						className: cn("overflow-hidden rounded-[14px] text-left ring-1 ring-transparent", wallpaperId === w.id && "ring-steel"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: w.src,
							alt: "",
							className: "h-24 w-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center justify-between bg-elevated px-3 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[12px] font-medium text-fg",
								children: w.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-subtle",
								children: w.credit
							})]
						})]
					}, w.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[16px] bg-elevated p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[12px] font-medium text-fg",
						children: "Stations volume"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "range",
						min: 0,
						max: 1,
						step: .01,
						value: volume,
						onChange: (e) => setVolume(Number(e.target.value)),
						className: "mt-3 w-full accent-steel",
						"aria-label": "Volume"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setReducedMotion(!reduced),
					className: "rounded-[16px] bg-elevated p-4 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[12px] font-medium text-fg",
						children: "Motion"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-[12px] text-muted",
						children: reduced ? "Reduced — boot and windows stay still." : "Full — short, quiet motion."
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 flex items-center gap-4 rounded-[16px] bg-elevated p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Seal, { className: "h-12 w-12" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-fg",
					children: "Sovereign 1.0"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 font-mono text-[11px] text-muted",
					children: "meridian · kernel 0.9.4-steel · telemetry /dev/null"
				})] })]
			})
		]
	});
}
var HELP = `commands
  help          this list
  ls            list directory
  cd [path]     change directory
  pwd           print working directory
  cat <file>    print a file
  open <app>    launch an app
  whoami        operator
  uname         system identity
  neofetch      plate
  ps            open windows
  lock          lock the session
  clear         clear the scroll
  date          local time`;
function neofetch() {
	return [
		"      .--.          operator@meridian",
		"     /    \\         ----------------",
		"    |  ·   |        OS:     Sovereign 1.0",
		"     \\    /         Host:   meridian",
		"      '--'          Kernel: 0.9.4-steel",
		"                    Shell:  sh",
		"                    Seal:   verified",
		"                    Net:    guest / default deny",
		"                    Disk:   local only"
	].join("\n");
}
function TerminalApp() {
	const [cwd, setCwd] = (0, import_react.useState)("/Home");
	const [lines, setLines] = (0, import_react.useState)([{
		t: "out",
		v: "Sovereign sh · type help"
	}]);
	const [input, setInput] = (0, import_react.useState)("");
	const [hist, setHist] = (0, import_react.useState)([]);
	const [hi, setHi] = (0, import_react.useState)(-1);
	const end = (0, import_react.useRef)(null);
	const field = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		end.current?.scrollIntoView({ block: "end" });
	}, [lines]);
	const run = (raw) => {
		const text = raw.trim();
		const next = [...lines, {
			t: "in",
			v: `${cwd} ▸ ${text}`
		}];
		if (!text) {
			setLines(next);
			return;
		}
		setHist((h) => [text, ...h.filter((x) => x !== text)].slice(0, 40));
		setHi(-1);
		const [cmd, ...rest] = text.split(/\s+/);
		const arg = rest.join(" ");
		const out = (v, err = false) => {
			next.push({
				t: err ? "err" : "out",
				v
			});
		};
		switch (cmd) {
			case "help":
				out(HELP);
				break;
			case "clear":
				setLines([]);
				setInput("");
				return;
			case "pwd":
				out(cwd);
				break;
			case "whoami":
				out("operator");
				break;
			case "date":
				out((/* @__PURE__ */ new Date()).toString());
				break;
			case "uname":
				out("Sovereign meridian 1.0.0 steel");
				break;
			case "neofetch":
				out(neofetch());
				break;
			case "lock":
				useOS.getState().lock();
				out("session locked");
				break;
			case "ps": {
				const wins = useOS.getState().windows;
				out(wins.length ? wins.map((w) => `${w.appId.padEnd(12)} ${w.minimized ? "min" : "run"}  z${w.z}`).join("\n") : "(no windows)");
				break;
			}
			case "ls": {
				const p = arg ? resolvePath(cwd, arg) : cwd;
				const n = nodeAt(p);
				if (!n) out(`ls: ${p}: not found`, true);
				else if (n.kind !== "folder") out(n.name);
				else out(childrenOf(p).map((c) => c.kind === "folder" ? c.name + "/" : c.name).join("  ") || "(empty)");
				break;
			}
			case "cd": {
				const p = resolvePath(cwd, arg || "~");
				const n = nodeAt(p);
				if (!n) out(`cd: ${p}: not found`, true);
				else if (n.kind !== "folder") out(`cd: ${p}: not a directory`, true);
				else setCwd(p);
				break;
			}
			case "cat": {
				if (!arg) {
					out("cat: missing file", true);
					break;
				}
				const p = resolvePath(cwd, arg);
				const n = nodeAt(p);
				if (!n) out(`cat: ${p}: not found`, true);
				else if (n.kind === "folder") out(`cat: ${p}: is a directory`, true);
				else out(n.content ?? `(binary ${n.kind})`);
				break;
			}
			case "open": {
				const id = (arg || "").toLowerCase();
				if (![
					"files",
					"terminal",
					"settings",
					"notes",
					"mail",
					"calendar",
					"monitor",
					"music",
					"vault",
					"atlas",
					"photos",
					"calculator"
				].includes(id)) out(`open: unknown app '${arg}'`, true);
				else {
					useOS.getState().openApp(id);
					out(`opened ${id}`);
				}
				break;
			}
			case "echo":
				out(arg);
				break;
			default: out(`${cmd}: command not found`, true);
		}
		setLines(next);
		setInput("");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col bg-ink px-3 py-2 font-mono text-[12px] leading-relaxed text-fg",
		onClick: () => field.current?.focus(),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "os-scroll min-h-0 flex-1 overflow-auto whitespace-pre-wrap",
			children: [lines.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: l.t === "in" ? "text-muted" : l.t === "err" ? "text-danger" : "text-fg",
				children: l.v
			}, i)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: end })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "flex items-center gap-2 pt-1",
			onSubmit: (e) => {
				e.preventDefault();
				run(input);
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "shrink-0 text-live",
					children: "▸"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "shrink-0 text-subtle",
					children: cwd
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: field,
					value: input,
					autoFocus: true,
					spellCheck: false,
					onChange: (e) => setInput(e.target.value),
					onKeyDown: (e) => {
						if (e.key === "ArrowUp") {
							e.preventDefault();
							const n = Math.min(hist.length - 1, hi + 1);
							if (hist[n]) {
								setHi(n);
								setInput(hist[n]);
							}
						} else if (e.key === "ArrowDown") {
							e.preventDefault();
							const n = hi - 1;
							if (n < 0) {
								setHi(-1);
								setInput("");
							} else {
								setHi(n);
								setInput(hist[n]);
							}
						}
					},
					className: "min-w-0 flex-1 bg-transparent text-fg outline-none",
					"aria-label": "Terminal input"
				})
			]
		})]
	});
}
var KEYS = [
	{
		label: "Operator",
		value: "sover1mrdn7k4e8q2w9c5n",
		kind: "ed25519"
	},
	{
		label: "Seal",
		value: "meridian-1.0",
		kind: "charter"
	},
	{
		label: "Ledger head",
		value: "9f3a…c21e",
		kind: "sha-256"
	}
];
function VaultApp() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "os-scroll h-full overflow-auto p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Seal, { className: "h-14 w-14" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] tracking-[0.18em] text-subtle uppercase",
					children: "Vault"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-semibold tracking-[-0.03em]",
					children: "Operator identity"
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plate, {
						label: "Status",
						value: "Sealed",
						live: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plate, {
						label: "Telemetry",
						value: "/dev/null"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plate, {
						label: "Entries",
						value: "1,842"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-[11px] font-medium tracking-[0.16em] text-subtle uppercase",
					children: "Keys on this disk"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-2",
					children: KEYS.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between rounded-[14px] bg-elevated px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-[13px] font-medium text-fg",
							children: k.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-mono text-[11px] text-muted",
							children: k.value
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] tracking-wider text-subtle uppercase",
							children: k.kind
						})]
					}, k.label))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 rounded-[16px] bg-elevated p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-[12px] font-medium text-fg",
					children: "Charter excerpt"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-[13px] leading-relaxed text-muted",
					children: "This machine belongs to the operator. No remote party holds a key, a log, or a claim. Every outbound packet is an explicit act. Background chatter is a defect."
				})]
			})
		]
	});
}
function Plate({ label, value, live }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-[14px] bg-elevated px-3 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-[11px] tracking-[0.14em] text-subtle uppercase",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-1 flex items-center gap-2 font-mono text-sm text-fg",
			children: [live && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-live" }), value]
		})]
	});
}
function AppBody({ appId, payload }) {
	switch (appId) {
		case "files": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilesApp, {});
		case "terminal": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TerminalApp, {});
		case "settings": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsApp, {});
		case "notes": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotesApp, {});
		case "mail": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailApp, {});
		case "calendar": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarApp, {});
		case "monitor": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonitorApp, {});
		case "music": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MusicApp, {});
		case "vault": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VaultApp, {});
		case "atlas": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtlasApp, {});
		case "photos": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotosApp, { payload });
		case "calculator": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalculatorApp, {});
		default: return null;
	}
}
var HANDLES = [
	{
		dir: "n",
		className: "top-0 right-2 left-2 h-1 cursor-n-resize"
	},
	{
		dir: "s",
		className: "right-2 bottom-0 left-2 h-1 cursor-s-resize"
	},
	{
		dir: "e",
		className: "top-2 right-0 bottom-2 w-1 cursor-e-resize"
	},
	{
		dir: "w",
		className: "top-2 bottom-2 left-0 w-1 cursor-w-resize"
	},
	{
		dir: "ne",
		className: "top-0 right-0 h-2 w-2 cursor-ne-resize"
	},
	{
		dir: "nw",
		className: "top-0 left-0 h-2 w-2 cursor-nw-resize"
	},
	{
		dir: "se",
		className: "right-0 bottom-0 h-2 w-2 cursor-se-resize"
	},
	{
		dir: "sw",
		className: "bottom-0 left-0 h-2 w-2 cursor-sw-resize"
	}
];
function WindowFrame({ win }) {
	const mobile = useMobile();
	const focusWindow = useOS((s) => s.focusWindow);
	const closeWindow = useOS((s) => s.closeWindow);
	const minimizeWindow = useOS((s) => s.minimizeWindow);
	const toggleMaximize = useOS((s) => s.toggleMaximize);
	const moveWindow = useOS((s) => s.moveWindow);
	const resizeWindow = useOS((s) => s.resizeWindow);
	const reduced = useOS((s) => s.reducedMotion);
	const app = getApp(win.appId);
	const drag = (0, import_react.useRef)(null);
	if (win.minimized) return null;
	const vw = typeof window === "undefined" ? 1200 : window.innerWidth;
	const vh = typeof window === "undefined" ? 800 : window.innerHeight;
	const maximized = win.maximized || mobile;
	const style = maximized ? {
		top: 40,
		left: 0,
		width: vw,
		height: vh - 40 - (mobile ? 84 : 0),
		zIndex: win.z,
		borderRadius: mobile ? 0 : void 0
	} : {
		top: win.y,
		left: win.x,
		width: win.w,
		height: win.h,
		zIndex: win.z
	};
	const onDragStart = (e) => {
		if (maximized || mobile) return;
		if (e.target.closest("button")) return;
		focusWindow(win.id);
		drag.current = {
			dx: e.clientX - win.x,
			dy: e.clientY - win.y
		};
		e.currentTarget.setPointerCapture(e.pointerId);
	};
	const onDragMove = (e) => {
		if (!drag.current) return;
		const x = Math.max(0, Math.min(vw - 120, e.clientX - drag.current.dx));
		const y = Math.max(40, Math.min(vh - 80, e.clientY - drag.current.dy));
		moveWindow(win.id, x, y);
	};
	const onDragEnd = () => {
		drag.current = null;
	};
	const onResizeStart = (dir) => (e) => {
		if (maximized || mobile) return;
		e.stopPropagation();
		focusWindow(win.id);
		const start = {
			x: e.clientX,
			y: e.clientY,
			wx: win.x,
			wy: win.y,
			ww: win.w,
			wh: win.h
		};
		e.currentTarget.setPointerCapture(e.pointerId);
		const move = (ev) => {
			const dx = ev.clientX - start.x;
			const dy = ev.clientY - start.y;
			let x = start.wx;
			let y = start.wy;
			let w = start.ww;
			let h = start.wh;
			if (dir.includes("e")) w = start.ww + dx;
			if (dir.includes("s")) h = start.wh + dy;
			if (dir.includes("w")) {
				x = start.wx + dx;
				w = start.ww - dx;
			}
			if (dir.includes("n")) {
				y = start.wy + dy;
				h = start.wh - dy;
			}
			w = Math.max(app.minSize.w, w);
			h = Math.max(app.minSize.h, h);
			if (dir.includes("w")) x = start.wx + (start.ww - w);
			if (dir.includes("n")) y = Math.max(40, start.wy + (start.wh - h));
			resizeWindow(win.id, x, y, w, h);
		};
		const up = () => {
			window.removeEventListener("pointermove", move);
			window.removeEventListener("pointerup", up);
		};
		window.addEventListener("pointermove", move);
		window.addEventListener("pointerup", up);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: cn("absolute flex flex-col overflow-hidden bg-surface text-fg shadow-[var(--shadow-win)]", maximized ? "rounded-none md:rounded-t-[14px]" : "rounded-[14px]", !reduced && "win-enter"),
		style,
		onPointerDown: () => focusWindow(win.id),
		onContextMenu: (e) => e.stopPropagation(),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex h-10 shrink-0 cursor-default items-center gap-2 border-b border-line px-2",
				onPointerDown: onDragStart,
				onPointerMove: onDragMove,
				onPointerUp: onDragEnd,
				onDoubleClick: () => !mobile && toggleMaximize(win.id),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGlyph, {
						appId: win.appId,
						size: 22
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "min-w-0 flex-1 truncate text-[12px] font-medium tracking-[-0.01em]",
						children: win.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center",
						children: [!mobile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WinBtn, {
							label: "Minimize",
							onClick: () => minimizeWindow(win.id),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-3.5 w-3.5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WinBtn, {
							label: "Maximize",
							onClick: () => toggleMaximize(win.id),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3 w-3" })
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WinBtn, {
							label: "Close",
							danger: true,
							onClick: () => closeWindow(win.id),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative min-h-0 flex-1 overflow-hidden bg-ink-soft",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppBody, {
					appId: win.appId,
					payload: win.payload
				})
			}),
			!maximized && HANDLES.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("absolute z-10", h.className),
				onPointerDown: onResizeStart(h.dir)
			}, h.dir))
		]
	});
}
function WinBtn({ children, onClick, label, danger }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		onClick,
		className: cn("flex h-7 w-7 items-center justify-center rounded-[8px] text-muted hover:bg-fg/8 hover:text-fg", danger && "hover:bg-danger/15 hover:text-danger"),
		children
	});
}
function Desktop() {
	const windows = useOS((s) => s.windows);
	const overlay = useOS((s) => s.overlay);
	const contextMenu = useOS((s) => s.contextMenu);
	const closeOverlay = useOS((s) => s.closeOverlay);
	const setOverlay = useOS((s) => s.setOverlay);
	const setContextMenu = useOS((s) => s.setContextMenu);
	const lock = useOS((s) => s.lock);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			const meta = e.metaKey || e.ctrlKey;
			if (meta && e.key.toLowerCase() === " ") {
				e.preventDefault();
				setOverlay("spotlight");
			} else if (meta && e.key.toLowerCase() === "l") {
				e.preventDefault();
				lock();
			} else if (e.key === "Escape") {
				closeOverlay();
				setContextMenu(null);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [
		closeOverlay,
		lock,
		setContextMenu,
		setOverlay
	]);
	const dismiss = () => {
		closeOverlay();
		setContextMenu(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "os-root os-grain",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-0",
				onClick: dismiss,
				onContextMenu: (e) => {
					e.preventDefault();
					setContextMenu({
						x: e.clientX,
						y: e.clientY
					});
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallpaper, { dim: .22 })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onPointerDown: (e) => e.stopPropagation(),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onContextMenu: (e) => e.stopPropagation(),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DesktopIcons, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-20",
				children: windows.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WindowFrame, { win: w }, w.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onPointerDown: (e) => e.stopPropagation(),
				onContextMenu: (e) => e.stopPropagation(),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dock, {})
			}),
			overlay === "launcher" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Launcher, {}),
			overlay === "spotlight" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spotlight, {}),
			overlay === "control" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ControlCenter, {}),
			overlay === "notifications" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotificationCenter, {}),
			contextMenu && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextMenu, {
				x: contextMenu.x,
				y: contextMenu.y
			})
		]
	});
}
function LockScreen() {
	const now = useNow(1e3);
	const unlock = useOS((s) => s.unlock);
	const mobile = useMobile();
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			if (e.key === "Enter" || e.key === " ") {
				e.preventDefault();
				unlock();
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [unlock]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: "os-root os-grain text-left",
		onClick: unlock,
		"aria-label": "Unlock Sovereign",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallpaper, { dim: .38 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative z-10 flex h-full flex-col items-center justify-between px-6 py-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-steel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Seal, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-medium tracking-[0.38em] uppercase",
						children: "Sovereign"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-sans text-[72px] leading-none font-semibold tracking-[-0.05em] text-fg tabular-nums sm:text-[112px]",
						children: formatTime(now)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-lg font-medium tracking-[-0.02em] text-steel",
						children: formatDate(now, true)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 rounded-full bg-elevated/80 px-3 py-2 shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-fg)_10%,transparent)] backdrop-blur-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/brand/operator.jpg",
							alt: "",
							className: "h-8 w-8 rounded-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pr-2 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-fg",
								children: "Operator"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-[10px] text-subtle",
								children: "meridian"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] tracking-[0.2em] text-muted uppercase",
						children: mobile ? "Tap to enter" : "Press enter"
					})]
				})
			]
		})]
	});
}
function SovereignOS() {
	const phase = useOS((s) => s.phase);
	const hydrate = useOS((s) => s.hydrate);
	(0, import_react.useEffect)(() => {
		hydrate();
	}, [hydrate]);
	if (phase === "boot") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BootScreen, {});
	if (phase === "lock") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockScreen, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Desktop, {});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SovereignOS, {});
}
//#endregion
export { Home as component };
