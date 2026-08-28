import { useEffect, useRef, useState } from "react";
import { childrenOf, nodeAt, resolvePath } from "@/lib/os/fs";
import { useOS } from "@/lib/os/store";
import type { AppId } from "@/lib/os/types";

type Line = { t: "in" | "out" | "err"; v: string };

const HELP = `commands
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
    "                    Disk:   local only",
  ].join("\n");
}

export function TerminalApp() {
  const [cwd, setCwd] = useState("/Home");
  const [lines, setLines] = useState<Line[]>([
    { t: "out", v: "Sovereign sh · type help" },
  ]);
  const [input, setInput] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const end = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  const run = (raw: string) => {
    const text = raw.trim();
    const next: Line[] = [...lines, { t: "in", v: `${cwd} ▸ ${text}` }];
    if (!text) {
      setLines(next);
      return;
    }
    setHist((h) => [text, ...h.filter((x) => x !== text)].slice(0, 40));
    setHi(-1);
    const [cmd, ...rest] = text.split(/\s+/);
    const arg = rest.join(" ");
    const out = (v: string, err = false) => {
      next.push({ t: err ? "err" : "out", v });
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
        out(new Date().toString());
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
        out(
          wins.length
            ? wins.map((w) => `${w.appId.padEnd(12)} ${w.minimized ? "min" : "run"}  z${w.z}`).join("\n")
            : "(no windows)",
        );
        break;
      }
      case "ls": {
        const p = arg ? resolvePath(cwd, arg) : cwd;
        const n = nodeAt(p);
        if (!n) out(`ls: ${p}: not found`, true);
        else if (n.kind !== "folder") out(n.name);
        else out(childrenOf(p).map((c) => (c.kind === "folder" ? c.name + "/" : c.name)).join("  ") || "(empty)");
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
        const id = (arg || "").toLowerCase() as AppId;
        const known = [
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
          "calculator",
        ];
        if (!known.includes(id)) out(`open: unknown app '${arg}'`, true);
        else {
          useOS.getState().openApp(id);
          out(`opened ${id}`);
        }
        break;
      }
      case "echo":
        out(arg);
        break;
      default:
        out(`${cmd}: command not found`, true);
    }
    setLines(next);
    setInput("");
  };

  return (
    <div
      className="flex h-full flex-col bg-ink px-3 py-2 font-mono text-[12px] leading-relaxed text-fg"
      onClick={() => field.current?.focus()}
    >
      <div className="os-scroll min-h-0 flex-1 overflow-auto whitespace-pre-wrap">
        {lines.map((l, i) => (
          <div
            key={i}
            className={
              l.t === "in" ? "text-muted" : l.t === "err" ? "text-danger" : "text-fg"
            }
          >
            {l.v}
          </div>
        ))}
        <div ref={end} />
      </div>
      <form
        className="flex items-center gap-2 pt-1"
        onSubmit={(e) => {
          e.preventDefault();
          run(input);
        }}
      >
        <span className="shrink-0 text-live">▸</span>
        <span className="shrink-0 text-subtle">{cwd}</span>
        <input
          ref={field}
          value={input}
          autoFocus
          spellCheck={false}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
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
          }}
          className="min-w-0 flex-1 bg-transparent text-fg outline-none"
          aria-label="Terminal input"
        />
      </form>
    </div>
  );
}
