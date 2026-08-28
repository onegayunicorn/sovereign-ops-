import { useEffect } from "react";
import { useOS } from "@/lib/os/store";
import { BootScreen } from "./BootScreen.tsx";
import { Desktop } from "./Desktop.tsx";
import { LockScreen } from "./LockScreen.tsx";

export function SovereignOS() {
  const phase = useOS((s) => s.phase);
  const hydrate = useOS((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  if (phase === "boot") return <BootScreen />;
  if (phase === "lock") return <LockScreen />;
  return <Desktop />;
}
