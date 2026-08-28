import type { AppId } from "@/lib/os/types";
import { AtlasApp } from "./AtlasApp";
import { CalculatorApp } from "./CalculatorApp";
import { CalendarApp } from "./CalendarApp";
import { FilesApp } from "./FilesApp";
import { MailApp } from "./MailApp";
import { MonitorApp } from "./MonitorApp";
import { MusicApp } from "./MusicApp";
import { NotesApp } from "./NotesApp";
import { PhotosApp } from "./PhotosApp";
import { SettingsApp } from "./SettingsApp";
import { TerminalApp } from "./TerminalApp";
import { VaultApp } from "./VaultApp";

export function AppBody({
  appId,
  payload,
}: {
  appId: AppId;
  payload?: Record<string, string>;
}) {
  switch (appId) {
    case "files":
      return <FilesApp />;
    case "terminal":
      return <TerminalApp />;
    case "settings":
      return <SettingsApp />;
    case "notes":
      return <NotesApp />;
    case "mail":
      return <MailApp />;
    case "calendar":
      return <CalendarApp />;
    case "monitor":
      return <MonitorApp />;
    case "music":
      return <MusicApp />;
    case "vault":
      return <VaultApp />;
    case "atlas":
      return <AtlasApp />;
    case "photos":
      return <PhotosApp payload={payload} />;
    case "calculator":
      return <CalculatorApp />;
    default:
      return null;
  }
}
