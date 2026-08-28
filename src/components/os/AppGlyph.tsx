import { getApp } from "@/lib/os/apps";
import type { AppId } from "@/lib/os/types";
import { cn } from "@/lib/utils";

export function AppGlyph({
  appId,
  size = 44,
  className,
}: {
  appId: AppId;
  size?: number;
  className?: string;
}) {
  const app = getApp(appId);
  const Icon = app.icon;
  const iconSize = Math.round(size * 0.46);
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-[22%] bg-elevated text-steel shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-fg)_10%,transparent)]",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <Icon style={{ width: iconSize, height: iconSize }} strokeWidth={1.6} />
    </span>
  );
}
