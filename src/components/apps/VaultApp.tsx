import { Seal } from "@/components/os/Seal";

const KEYS = [
  { label: "Operator", value: "sover1mrdn7k4e8q2w9c5n", kind: "ed25519" },
  { label: "Seal", value: "meridian-1.0", kind: "charter" },
  { label: "Ledger head", value: "9f3a…c21e", kind: "sha-256" },
];

export function VaultApp() {
  return (
    <div className="os-scroll h-full overflow-auto p-5">
      <div className="flex items-center gap-4">
        <Seal className="h-14 w-14" />
        <div>
          <p className="text-[11px] tracking-[0.18em] text-subtle uppercase">Vault</p>
          <h2 className="text-xl font-semibold tracking-[-0.03em]">Operator identity</h2>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Plate label="Status" value="Sealed" live />
        <Plate label="Telemetry" value="/dev/null" />
        <Plate label="Entries" value="1,842" />
      </div>

      <section className="mt-6">
        <h3 className="text-[11px] font-medium tracking-[0.16em] text-subtle uppercase">
          Keys on this disk
        </h3>
        <ul className="mt-3 space-y-2">
          {KEYS.map((k) => (
            <li
              key={k.label}
              className="flex items-center justify-between rounded-[14px] bg-elevated px-4 py-3"
            >
              <span>
                <span className="block text-[13px] font-medium text-fg">{k.label}</span>
                <span className="block font-mono text-[11px] text-muted">{k.value}</span>
              </span>
              <span className="text-[10px] tracking-wider text-subtle uppercase">{k.kind}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6 rounded-[16px] bg-elevated p-4">
        <h3 className="text-[12px] font-medium text-fg">Charter excerpt</h3>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">
          This machine belongs to the operator. No remote party holds a key, a log, or a
          claim. Every outbound packet is an explicit act. Background chatter is a defect.
        </p>
      </section>
    </div>
  );
}

function Plate({
  label,
  value,
  live,
}: {
  label: string;
  value: string;
  live?: boolean;
}) {
  return (
    <div className="rounded-[14px] bg-elevated px-3 py-3">
      <p className="text-[11px] tracking-[0.14em] text-subtle uppercase">{label}</p>
      <p className="mt-1 flex items-center gap-2 font-mono text-sm text-fg">
        {live && <span className="h-1.5 w-1.5 rounded-full bg-live" />}
        {value}
      </p>
    </div>
  );
}
