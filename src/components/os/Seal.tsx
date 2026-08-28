import { cn } from "@/lib/utils";

export function Seal({
  className,
  draw = false,
}: {
  className?: string;
  draw?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("text-steel", className)}
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="28"
        stroke="currentColor"
        strokeWidth="1.4"
        className={draw ? "seal-draw" : undefined}
      />
      <path
        d="M32 6v52"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        className={draw ? "seal-draw" : undefined}
        style={draw ? { animationDelay: "120ms" } : undefined}
      />
      <path
        d="M10 32c8-16 36-16 44 0"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        className={draw ? "seal-draw" : undefined}
        style={draw ? { animationDelay: "220ms" } : undefined}
      />
      <path
        d="M14 40c10-10 26-10 36 0"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        className={draw ? "seal-draw" : undefined}
        style={draw ? { animationDelay: "320ms" } : undefined}
      />
      <circle cx="32" cy="32" r="2.6" fill="currentColor" />
    </svg>
  );
}
