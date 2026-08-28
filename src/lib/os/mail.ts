import type { MailMessage, OSNotification } from "./types";

export const MAIL: MailMessage[] = [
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

— Meridian`,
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

No outbound packets.`,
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

Open Stations from the dock.`,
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

The fjord plate is the default lock. You can change it in Settings without leaving the machine.`,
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

Restore from disk. Not from a vendor.`,
  },
];

export const SEED_NOTIFICATIONS: OSNotification[] = [
  {
    id: "n1",
    title: "Vault",
    body: "Checksum rotated. Operator key untouched.",
    time: "06:40",
    appId: "vault",
    read: false,
  },
  {
    id: "n2",
    title: "Charter",
    body: "Edition 1.0 is sealed on this machine.",
    time: "08:12",
    appId: "atlas",
    read: false,
  },
];
