import { useState } from "react";
import { MAIL } from "@/lib/os/mail";
import { useOS } from "@/lib/os/store";
import { cn } from "@/lib/utils";

export function MailApp() {
  const readMail = useOS((s) => s.readMail);
  const markMailRead = useOS((s) => s.markMailRead);
  const [id, setId] = useState(MAIL[0].id);
  const msg = MAIL.find((m) => m.id === id) ?? MAIL[0];
  const isUnread = (mid: string, unread: boolean) => unread && !readMail.includes(mid);

  return (
    <div className="flex h-full min-h-0">
      <aside className="w-[44%] min-w-0 border-r border-line sm:w-72">
        <div className="px-3 py-2 text-[11px] tracking-[0.16em] text-subtle uppercase">
          Inbox
        </div>
        <ul className="os-scroll h-[calc(100%-32px)] overflow-auto">
          {MAIL.map((m) => (
            <li key={m.id}>
              <button
                type="button"
                onClick={() => {
                  setId(m.id);
                  markMailRead(m.id);
                }}
                className={cn(
                  "flex w-full flex-col gap-0.5 border-b border-line px-3 py-3 text-left",
                  m.id === id ? "bg-fg/8" : "hover:bg-fg/5",
                )}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-[12.5px] font-medium text-fg">
                    {isUnread(m.id, m.unread) && (
                      <span className="h-1.5 w-1.5 rounded-full bg-live" />
                    )}
                    {m.fromName}
                  </span>
                  <span className="font-mono text-[10px] text-subtle">{m.time}</span>
                </span>
                <span className="truncate text-[12px] text-fg">{m.subject}</span>
                <span className="truncate text-[11px] text-muted">{m.preview}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>
      <article className="os-scroll min-w-0 flex-1 overflow-auto p-5">
        <p className="text-[11px] tracking-[0.14em] text-subtle uppercase">{msg.tag}</p>
        <h2 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-fg">
          {msg.subject}
        </h2>
        <p className="mt-2 text-[12px] text-muted">
          {msg.fromName} · {msg.from} · {msg.time}
        </p>
        <pre className="mt-6 font-sans text-[13.5px] leading-relaxed whitespace-pre-wrap text-fg">
          {msg.body}
        </pre>
      </article>
    </div>
  );
}
