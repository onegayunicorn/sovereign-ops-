import type { FSNode } from "./types";

const D = "28 Aug 2026";

export const FS: Record<string, FSNode> = {
  "/": { id: "/", name: "Sovereign", kind: "folder", parent: null, modified: D },
  "/Home": { id: "/Home", name: "Home", kind: "folder", parent: "/", modified: D },
  "/Home/Documents": {
    id: "/Home/Documents",
    name: "Documents",
    kind: "folder",
    parent: "/Home",
    modified: D,
  },
  "/Home/Pictures": {
    id: "/Home/Pictures",
    name: "Pictures",
    kind: "folder",
    parent: "/Home",
    modified: D,
  },
  "/Home/Music": { id: "/Home/Music", name: "Music", kind: "folder", parent: "/Home", modified: D },
  "/Home/Downloads": {
    id: "/Home/Downloads",
    name: "Downloads",
    kind: "folder",
    parent: "/Home",
    modified: D,
  },
  "/System": { id: "/System", name: "System", kind: "folder", parent: "/", modified: D },
  "/Vault": { id: "/Vault", name: "Vault", kind: "folder", parent: "/", modified: D },
  "/Vault/keys": { id: "/Vault/keys", name: "keys", kind: "folder", parent: "/Vault", modified: D },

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
`,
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
`,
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
`,
  },

  "/Home/Pictures/Fjord.jpg": {
    id: "/Home/Pictures/Fjord.jpg",
    name: "Fjord.jpg",
    kind: "image",
    parent: "/Home/Pictures",
    modified: D,
    size: "2.1 MB",
    src: "/wallpapers/fjord.jpg",
    photoId: "fjord",
  },
  "/Home/Pictures/Hall.jpg": {
    id: "/Home/Pictures/Hall.jpg",
    name: "Hall.jpg",
    kind: "image",
    parent: "/Home/Pictures",
    modified: D,
    size: "1.8 MB",
    src: "/wallpapers/hall.jpg",
    photoId: "hall",
  },
  "/Home/Pictures/Ridge.jpg": {
    id: "/Home/Pictures/Ridge.jpg",
    name: "Ridge.jpg",
    kind: "image",
    parent: "/Home/Pictures",
    modified: D,
    size: "2.4 MB",
    src: "/wallpapers/ridge.jpg",
    photoId: "ridge",
  },
  "/Home/Pictures/Archive.jpg": {
    id: "/Home/Pictures/Archive.jpg",
    name: "Archive.jpg",
    kind: "image",
    parent: "/Home/Pictures",
    modified: D,
    size: "1.9 MB",
    src: "/wallpapers/archive.jpg",
    photoId: "archive",
  },
  "/Home/Pictures/Tide.jpg": {
    id: "/Home/Pictures/Tide.jpg",
    name: "Tide.jpg",
    kind: "image",
    parent: "/Home/Pictures",
    modified: D,
    size: "1.6 MB",
    src: "/photos/tide.jpg",
    photoId: "tide",
  },
  "/Home/Pictures/Observatory.jpg": {
    id: "/Home/Pictures/Observatory.jpg",
    name: "Observatory.jpg",
    kind: "image",
    parent: "/Home/Pictures",
    modified: D,
    size: "1.7 MB",
    src: "/photos/observatory.jpg",
    photoId: "observatory",
  },
  "/Home/Pictures/Rain.jpg": {
    id: "/Home/Pictures/Rain.jpg",
    name: "Rain.jpg",
    kind: "image",
    parent: "/Home/Pictures",
    modified: D,
    size: "1.5 MB",
    src: "/photos/rain.jpg",
    photoId: "rain",
  },

  "/Home/Music/Fjord.station": {
    id: "/Home/Music/Fjord.station",
    name: "Fjord.station",
    kind: "audio",
    parent: "/Home/Music",
    modified: D,
    size: "live",
    appId: "music",
  },
  "/Home/Music/Hall.station": {
    id: "/Home/Music/Hall.station",
    name: "Hall.station",
    kind: "audio",
    parent: "/Home/Music",
    modified: D,
    size: "live",
    appId: "music",
  },
  "/Home/Music/Ridge.station": {
    id: "/Home/Music/Ridge.station",
    name: "Ridge.station",
    kind: "audio",
    parent: "/Home/Music",
    modified: D,
    size: "live",
    appId: "music",
  },

  "/System/version": {
    id: "/System/version",
    name: "version",
    kind: "text",
    parent: "/System",
    modified: D,
    size: "48 B",
    content: "Sovereign 1.0.0 (meridian)\nkernel 0.9.4-steel\n",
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
`,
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
`,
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
`,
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
`,
  },
  "/Vault/keys/operator.pub": {
    id: "/Vault/keys/operator.pub",
    name: "operator.pub",
    kind: "text",
    parent: "/Vault/keys",
    modified: D,
    size: "128 B",
    content: "sover1mrdn7k4e8q2w9c5n · ed25519 · local only\n",
  },
};

export function childrenOf(path: string): FSNode[] {
  return Object.values(FS)
    .filter((n) => n.parent === path)
    .sort((a, b) => {
      if (a.kind === "folder" && b.kind !== "folder") return -1;
      if (a.kind !== "folder" && b.kind === "folder") return 1;
      return a.name.localeCompare(b.name);
    });
}

export function resolvePath(cwd: string, input: string): string {
  if (!input || input === ".") return cwd;
  if (input === "~") return "/Home";
  const raw = input.startsWith("/")
    ? input
    : input.startsWith("~/")
      ? `/Home/${input.slice(2)}`
      : `${cwd === "/" ? "" : cwd}/${input}`;
  const parts: string[] = [];
  for (const p of raw.split("/")) {
    if (!p || p === ".") continue;
    if (p === "..") parts.pop();
    else parts.push(p);
  }
  return parts.length ? `/${parts.join("/")}` : "/";
}

export function nodeAt(path: string): FSNode | undefined {
  return FS[path];
}

export const SIDEBAR_ROOTS = [
  { path: "/Home", label: "Home" },
  { path: "/Home/Documents", label: "Documents" },
  { path: "/Home/Pictures", label: "Pictures" },
  { path: "/Home/Music", label: "Music" },
  { path: "/Vault", label: "Vault" },
  { path: "/System", label: "System" },
];
