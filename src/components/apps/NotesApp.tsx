import { Plus } from "lucide-react";
import { useOS } from "@/lib/os/store";
import { cn } from "@/lib/utils";

export function NotesApp() {
  const notes = useOS((s) => s.notes);
  const activeId = useOS((s) => s.activeNoteId);
  const setActiveNote = useOS((s) => s.setActiveNote);
  const updateNote = useOS((s) => s.updateNote);
  const addNote = useOS((s) => s.addNote);
  const active = notes.find((n) => n.id === activeId) ?? notes[0];

  return (
    <div className="flex h-full min-h-0">
      <aside className="w-40 shrink-0 border-r border-line bg-elevated/50 sm:w-48">
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-[11px] tracking-[0.16em] text-subtle uppercase">Notes</span>
          <button
            type="button"
            onClick={addNote}
            className="flex h-7 w-7 items-center justify-center rounded-[8px] text-steel hover:bg-fg/8"
            aria-label="New note"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <ul className="os-scroll h-[calc(100%-40px)] overflow-auto px-1.5">
          {notes.map((n) => (
            <li key={n.id}>
              <button
                type="button"
                onClick={() => setActiveNote(n.id)}
                className={cn(
                  "mb-0.5 w-full rounded-[10px] px-2.5 py-2 text-left",
                  n.id === active?.id ? "bg-fg/8" : "hover:bg-fg/5",
                )}
              >
                <span className="block truncate text-[12.5px] font-medium text-fg">
                  {n.title || "Untitled"}
                </span>
                <span className="block truncate text-[10px] text-subtle">{n.updated}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>
      {active && (
        <div className="flex min-w-0 flex-1 flex-col">
          <input
            value={active.title}
            onChange={(e) => updateNote(active.id, { title: e.target.value })}
            className="h-12 border-b border-line bg-transparent px-4 text-[15px] font-medium tracking-[-0.02em] text-fg outline-none"
          />
          <textarea
            value={active.body}
            onChange={(e) => updateNote(active.id, { body: e.target.value })}
            className="os-scroll min-h-0 flex-1 resize-none bg-transparent px-4 py-3 text-[13.5px] leading-relaxed text-fg outline-none"
            placeholder="Write on this machine."
          />
        </div>
      )}
    </div>
  );
}
