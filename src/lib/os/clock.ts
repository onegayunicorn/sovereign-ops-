import { useEffect, useState } from "react";

export function useNow(ms = 1000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), ms);
    return () => clearInterval(t);
  }, [ms]);
  return now;
}

export function formatTime(d: Date, withSeconds = false) {
  return d.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
    second: withSeconds ? "2-digit" : undefined,
  });
}

export function formatDate(d: Date, long = false) {
  return d.toLocaleDateString(undefined, {
    weekday: long ? "long" : "short",
    month: long ? "long" : "short",
    day: "numeric",
  });
}

export function uid(prefix = "id") {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export function isMobileViewport() {
  if (typeof window === "undefined") return false;
  return window.innerWidth < 720;
}

export function useMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const apply = () => setMobile(window.innerWidth < 720);
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);
  return mobile;
}
