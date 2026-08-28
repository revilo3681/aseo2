import { useEffect, useState } from "react";
import { CHAPTERS, Logo, type Chapter } from "../lib/fx";

/* ---------- capas de fondo ---------- */
export function Background() {
  return (
    <>
      <div className="bg-grid" aria-hidden />
      <div className="bg-glow" aria-hidden />
      <div className="bg-vig" aria-hidden />
      <div className="bg-noise" aria-hidden />
    </>
  );
}

/* ---------- reloj UTC ---------- */
function useClock() {
  const [t, setT] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setT(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return t.toISOString().slice(11, 19);
}

/* ---------- barra superior ---------- */
function Led({ label, color }: { label: string; color: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className="led h-1.5 w-1.5 rounded-full" style={{ background: color }} />
      <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--muted)]">{label}</span>
    </span>
  );
}

export function TopBar() {
  const clock = useClock();
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-12 items-center gap-4 border-b border-[var(--line)] bg-[rgba(10,15,22,0.96)] px-4 md:px-6">
      <a href="#manifiesto" className="flex items-center gap-2.5">
        <Logo className="h-6 w-6" />
        <span className="font-disp text-[15px] font-bold tracking-wide text-[var(--ink)]">
          ASEO<span className="text-[var(--amber)]">_OS</span>
          <span className="ml-1.5 border border-[var(--line-2)] px-1 py-px font-mono text-[9px] tracking-[0.2em] text-[var(--muted)]">
            v2.0
          </span>
        </span>
      </a>
      <span className="lbl hidden lg:block">Biblia Maestra · Arquitectura de Sistemas Autónomos de Ingeniería</span>
      <div className="ml-auto flex items-center gap-4 md:gap-5">
        <span className="hidden items-center gap-4 sm:flex">
          <Led label="TEMPORAL" color="var(--green)" />
          <Led label="NATS" color="var(--cyan)" />
          <Led label="eBPF" color="var(--amber)" />
        </span>
        <span className="hidden font-mono text-[11px] text-[var(--muted)] md:block">
          BUDGET <span className="text-[var(--amber)]">$41.20</span>/50.00
        </span>
        <span className="border border-[var(--line-2)] bg-[var(--panel-2)] px-2 py-0.5 font-mono text-[11px] tabular-nums text-[var(--cyan)]">
          {clock} UTC
        </span>
      </div>
    </header>
  );
}

/* ---------- progreso de lectura ---------- */
export function ProgressBar() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <div className="fixed inset-x-0 top-12 z-50 h-[2px] bg-[var(--line)]">
      <div className="h-full bg-gradient-to-r from-[var(--amber)] to-[var(--green)]" style={{ width: `${p}%` }} />
    </div>
  );
}

/* ---------- ticker de actividad ---------- */
const EVENTS: { t: string; c: string }[] = [
  { t: "Backend Agent completó API de Usuarios · hash 8f4a2b…", c: "var(--green)" },
  { t: "QA Agent inyectó 24 mutantes · 24 eliminados", c: "var(--cyan)" },
  { t: "Critic Agent aprobó PR #42 → merge a main", c: "var(--green)" },
  { t: "eBPF bloqueó open(/etc/passwd) · SIGKILL en 40µs", c: "var(--red)" },
  { t: "Budget Governor: misión al 62% del presupuesto", c: "var(--amber)" },
  { t: "Architect Agent emitió ADR-043 · colas idempotentes", c: "var(--violet)" },
  { t: "Temporal: workflow wf-8841 checkpoint restaurado", c: "var(--cyan)" },
  { t: "Researcher indexó docs de Stripe · 412 páginas", c: "var(--cyan)" },
  { t: "Drive Sync: reporte ejecutivo PDF subido", c: "var(--green)" },
  { t: "Mutation score 94% · tarea sellada en Evidence Ledger", c: "var(--green)" },
  { t: "Watchdog: varianza σ=4.2 detectada · reasignando", c: "var(--red)" },
  { t: "Frontend Agent: coverage UI 91.3% · storybook verde", c: "var(--green)" },
];

export function TickerBar() {
  const items = [...EVENTS, ...EVENTS];
  return (
    <div className="ticker-scroll fixed inset-x-0 top-12 z-40 flex h-8 items-center overflow-hidden border-b border-[var(--line)] bg-[var(--panel-2)]">
      <span className="z-10 flex h-full shrink-0 items-center gap-2 border-r border-[var(--line)] bg-[var(--panel-2)] px-3">
        <span className="led h-1.5 w-1.5 rounded-full bg-[var(--green)]" />
        <span className="lbl !text-[9.5px] text-[var(--amber)]">Actividad</span>
      </span>
      <div className="ticker-track items-center">
        {items.map((e, i) => (
          <span key={i} className="flex items-center whitespace-nowrap font-mono text-[11px] text-[var(--muted)]">
            <span className="mx-4" style={{ color: e.c }}>◆</span>
            {e.t}
            <span className="ml-4 text-[var(--dim)]">//</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- sidebar con scrollspy ---------- */
export function Sidebar({ active }: { active: string }) {
  return (
    <aside className="fixed bottom-0 left-0 top-20 z-30 hidden w-60 overflow-y-auto border-r border-[var(--line)] bg-[rgba(10,15,22,0.7)] px-3 py-5 xl:block">
      <p className="lbl mb-3 px-2">Índice del documento</p>
      <nav className="flex flex-col gap-[2px]">
        {CHAPTERS.map((c) => {
          const on = active === c.id;
          return (
            <a
              key={c.id}
              href={`#${c.id}`}
              className={`group flex items-center gap-3 border-l-2 px-3 py-[7px] transition-all duration-200 ${
                on
                  ? "border-[var(--amber)] bg-[rgba(240,166,63,0.07)] text-[var(--ink)]"
                  : "border-transparent text-[var(--muted)] hover:border-[var(--line-2)] hover:text-[var(--ink)]"
              }`}
            >
              <span className={`font-mono text-[10px] ${on ? "text-[var(--amber)]" : "text-[var(--dim)]"}`}>{c.num}</span>
              <span className="truncate font-disp text-[12.5px] font-semibold tracking-wide">{c.title}</span>
              {on && <span className="led ml-auto h-1 w-1 rounded-full bg-[var(--amber)]" />}
            </a>
          );
        })}
      </nav>

      <div className="panel mt-6 px-3 py-3">
        <span className="tick tl" /><span className="tick br" />
        <p className="lbl mb-2 !text-[9.5px]">Estado del sistema</p>
        {[
          ["Ledger", "1.284 bloques", "var(--violet)"],
          ["Agentes", "11/11 online", "var(--green)"],
          ["Sandboxes", "gVisor armados", "var(--cyan)"],
          ["Grafo", "12.481 nodos", "var(--cyan)"],
        ].map(([k, v, c]) => (
          <div key={k} className="flex items-center justify-between py-1">
            <span className="font-mono text-[10.5px] text-[var(--dim)]">{k}</span>
            <span className="flex items-center gap-1.5 font-mono text-[10.5px]" style={{ color: c }}>
              <span className="h-1 w-1 rounded-full" style={{ background: c }} />
              {v}
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
}

/* ---------- navegación móvil ---------- */
export function MobileNav({ active }: { active: string }) {
  return (
    <div className="sticky top-20 z-30 -mx-0 flex gap-2 overflow-x-auto border-b border-[var(--line)] bg-[rgba(10,15,22,0.96)] px-4 py-2.5 xl:hidden">
      {CHAPTERS.map((c) => (
        <a
          key={c.id}
          href={`#${c.id}`}
          className={`shrink-0 border px-2.5 py-1 font-mono text-[10.5px] tracking-wide transition-colors ${
            active === c.id
              ? "border-[var(--amber)] text-[var(--amber)]"
              : "border-[var(--line-2)] text-[var(--muted)]"
          }`}
        >
          {c.num} · {c.title}
        </a>
      ))}
    </div>
  );
}

export { CHAPTERS };
export type { Chapter };
