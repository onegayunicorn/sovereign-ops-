import type { LucideIcon } from "lucide-react";

export type OSPhase = "boot" | "lock" | "desktop";

export type AppId =
  | "files"
  | "terminal"
  | "settings"
  | "notes"
  | "mail"
  | "calendar"
  | "monitor"
  | "music"
  | "vault"
  | "atlas"
  | "photos"
  | "calculator";

export type AppDef = {
  id: AppId;
  name: string;
  blurb: string;
  icon: LucideIcon;
  category: "system" | "create" | "connect" | "media";
  dock?: boolean;
  desktop?: boolean;
  defaultSize: { w: number; h: number };
  minSize: { w: number; h: number };
};

export type WindowInst = {
  id: string;
  appId: AppId;
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
  restore?: { x: number; y: number; w: number; h: number };
  payload?: Record<string, string>;
};

export type Wallpaper = {
  id: string;
  name: string;
  src: string;
  credit: string;
};

export type FSKind = "folder" | "text" | "image" | "audio" | "app";

export type FSNode = {
  id: string;
  name: string;
  kind: FSKind;
  parent: string | null;
  modified: string;
  size?: string;
  content?: string;
  src?: string;
  appId?: AppId;
  photoId?: string;
};

export type MailMessage = {
  id: string;
  from: string;
  fromName: string;
  subject: string;
  preview: string;
  body: string;
  time: string;
  unread: boolean;
  tag: "system" | "charter" | "vault" | "personal";
};

export type OSNotification = {
  id: string;
  title: string;
  body: string;
  time: string;
  appId?: AppId;
  read: boolean;
};

export type NoteDoc = {
  id: string;
  title: string;
  body: string;
  updated: string;
};

export type PersistedOS = {
  wallpaperId: string;
  volume: number;
  reducedMotion: boolean;
  notes: NoteDoc[];
  readMail: string[];
};
