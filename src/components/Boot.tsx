import { useEffect, useState } from "react";
import { Logo } from "../lib/fx";

type BootLine = { l: string; r?: string; rc?: string };

const LINES: BootLine[] = [
  { l: "> ASEO_KERNEL v2.0 — iniciando núcleo…" },
  { l: "> montando PLANO 1/5 · USER INTERFACE", r: "OK", rc: "text-[var(--green)]" },
  { l: "> montando PLANO 2/5 · CONTROL PLANE", r: "OK", rc: "text-[var(--green)]" },
  { l: "> montando PLANO 3/5 · EXECUTION PLANE", r: "OK", rc: "text-[var(--green)]" },
  { l: "> montando PLANO 4/5 · KNOWLEDGE PLANE", r: "OK", rc: "text-[var(--green)]" },
  { l: "> montando PLANO 5/5 · VERIFICATION PLANE", r: "OK", rc: "text-[var(--green)]" },
  { l: "> Temporal.io · durable execution", r: "CONECTADO", rc: "text-[var(--cyan)]" },
  { l: "> Neo4j · knowledge graph", r: "12.481 nodos", rc: "text-[var(--cyan)]" },
  { l: "> eBPF guards · filesystem / process", r: "ARMADOS", rc: "text-[var(--amber)]" },
  { l: "> Evidence Ledger · hash génesis", r: "0x00a3f8…", rc: "text-[var(--violet)]" },
  { l: "> plantilla de agentes", r: "11/11 EN LÍNEA", rc: "text-[var(--green)]" },
  { l: "> BIBLIA MAESTRA cargada · 13 capítulos + manifiesto", r: "▮", rc: "text-[var(--amber)]" },
];

export default function Boot({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    if (n >= LINES.length) {
      const t = window.setTimeout(() => {
        setFade(true);
        window.setTimeout(onDone, 600);
      }, 480);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setN(n + 1), n === 0 ? 350 : 190);
    return () => window.clearTimeout(t);
  }, [n, onDone]);

  const skip = () => {
    setFade(true);
    window.setTimeout(onDone, 280);
  };

  return (
    <div
      className={`fixed inset-0 z-[80] flex items-center justify-center bg-[var(--bg)] transition-opacity duration-500 ${
        fade ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      role="status"
      aria-label="Secuencia de arranque de ASEO"
    >
      <div className="w-full max-w-2xl px-6">
        <div className="mb-6 flex items-center gap-4">
          <Logo className="h-9 w-9" />
          <div>
            <p className="font-disp text-lg font-bold tracking-wide text-[var(--ink)]">
              ASEO<span className="text-[var(--amber)]">_OS</span>
            </p>
            <p className="lbl">Autonomous Software Engineer · kernel v2.0</p>
          </div>
          <span className="led ml-auto h-2 w-2 rounded-full bg-[var(--green)]" />
        </div>

        <div className="panel px-5 py-4">
          <span className="tick tl" /><span className="tick tr" /><span className="tick bl" /><span className="tick br" />
          <div className="min-h-[300px] font-mono text-[12.5px] leading-[1.9] text-[var(--muted)]">
            {LINES.slice(0, n).map((ln, i) => (
              <div key={i} className="flex items-baseline justify-between gap-4">
                <span className={i === n - 1 ? "text-[var(--ink)]" : ""}>{ln.l}</span>
                {ln.r && <span className={`shrink-0 font-semibold ${ln.rc ?? ""}`}>{ln.r}</span>}
              </div>
            ))}
            <span className="caret text-[var(--amber)]">▮</span>
          </div>
          <div className="mt-4 h-[3px] w-full bg-[var(--line)]">
            <div
              className="h-full bg-[var(--amber)] transition-all duration-300"
              style={{ width: `${(n / LINES.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <p className="lbl">Verificando integridad del documento maestro</p>
          <button
            onClick={skip}
            className="cursor-pointer border border-[var(--line-2)] px-4 py-1.5 font-mono text-[11px] tracking-[0.2em] text-[var(--muted)] transition-colors hover:border-[var(--amber)] hover:text-[var(--amber)]"
          >
            SALTAR ▸
          </button>
        </div>
      </div>
    </div>
  );
}
