import { CountUp, Panel, Reveal, SectionHead, Logo } from "../lib/fx";

const KPIS: { label: string; full: string; v: number; dec: number; pre?: string; suf: string; target: string; bar: number; c: string }[] = [
  { label: "VCR", full: "Verified Completion Rate", v: 92.4, dec: 1, suf: "%", target: "objetivo > 90%", bar: 92, c: "var(--green)" },
  { label: "MTTR", full: "Mean Time to Recovery", v: 1.8, dec: 1, suf: " min", target: "objetivo < 3 min", bar: 62, c: "var(--cyan)" },
  { label: "COST", full: "Cost per Verified Feature", v: 2.87, dec: 2, pre: "$", suf: "", target: "siempre a la baja", bar: 36, c: "var(--amber)" },
  { label: "REGR", full: "Regression Rate", v: 0.3, dec: 1, suf: "%", target: "tiende a 0", bar: 97, c: "var(--violet)" },
  { label: "AUTO", full: "Autonomy Duration", v: 96, dec: 0, suf: " h", target: "objetivo: días", bar: 80, c: "var(--green)" },
];

const ANATOMIA: [string, string, string][] = [
  ["El cerebro", "LLM", "var(--violet)"],
  ["El cuerpo", "Sandbox · AST · Git", "var(--amber)"],
  ["El sistema nervioso", "Temporal.io", "var(--cyan)"],
  ["La memoria a largo plazo", "Neo4j", "var(--green)"],
  ["El sistema inmunológico", "Verification · eBPF", "var(--red)"],
];

export default function Kpis() {
  return (
    <>
      {/* ============ CAPÍTULO 13 ============ */}
      <section id="cap-13" className="scroll-mt-28 border-t border-[var(--line)] px-5 py-20 md:px-10 xl:px-14">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            num="13"
            kicker="Métricas de éxito"
            title="KPIs del sistema"
            lead="¿Cómo sabemos que ASEO es mejor que un equipo humano o que Cursor/Copilot? No con opiniones: con cinco números auditables, medidos misión tras misión."
          />

          <div className="grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-5">
            {KPIS.map((k, i) => (
              <Reveal key={k.label} delay={i * 70}>
                <div className="group h-full bg-[var(--panel-2)] px-5 py-6 transition-colors hover:bg-[var(--panel)]">
                  <p className="lbl !text-[9.5px]">{k.full}</p>
                  <p className="mt-3 font-disp text-4xl font-bold tracking-tight" style={{ color: k.c }}>
                    <CountUp to={k.v} decimals={k.dec} prefix={k.pre ?? ""} suffix={k.suf} />
                  </p>
                  <p className="mt-1 font-mono text-[10px] text-[var(--dim)]">{k.target}</p>
                  <div className="mt-4 h-[5px] w-full bg-[var(--line)]">
                    <div className="h-full transition-[width] duration-1000 ease-out group-hover:opacity-80" style={{ width: `${k.bar}%`, background: k.c }} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <p className="max-w-3xl font-mono text-[11.5px] leading-6 text-[var(--dim)]">
              // VCR mide tareas que pasan el Evidence Ledger sin intervención humana. MTTR mide cuánto tarda el
              Watchdog en detectar, matar y reasignar un agente atascado. Cada número sale del Ledger, no de un
              auto-reporte del agente.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ EPÍLOGO ============ */}
      <section id="epilogo" className="scroll-mt-28 border-t border-[var(--line)] px-5 py-24 md:px-10 xl:px-14">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] tracking-[0.28em] text-[var(--amber)]">[ EPÍLOGO ]</span>
              <span className="h-px flex-1 bg-[var(--line)]" />
              <span className="lbl hidden sm:block">El futuro de la ingeniería</span>
            </div>
          </Reveal>

          {/* anatomía */}
          <Reveal delay={100}>
            <div className="mt-10 grid gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-5">
              {ANATOMIA.map(([t, v, c]) => (
                <div key={t} className="group bg-[var(--panel-2)] px-4 py-5 transition-colors hover:bg-[var(--panel)]">
                  <p className="lbl !text-[9px]">{t}</p>
                  <p className="mt-2 font-disp text-[15px] font-bold uppercase leading-tight tracking-wide transition-transform duration-300 group-hover:-translate-y-0.5" style={{ color: c }}>
                    {v}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150}>
            <p className="mt-12 max-w-3xl text-[15px] leading-8 text-[var(--muted)]">
              Nada de esto es ciencia ficción: cada pieza — Temporal.io, Tree-sitter, Neo4j, eBPF, MASAI, Model
              Routing — <strong className="text-[var(--ink)]">existe hoy</strong> y la usan las empresas más grandes del
              mundo. La innovación de ASEO no es una nueva red neuronal: es la{" "}
              <strong className="text-[var(--amber)]">arquitectura de sistemas</strong>. Cuando construyas esto, dejarás
              de ser “un programador que usa IA” para convertirte en el{" "}
              <strong className="text-[var(--ink)]">Director de Ingeniería de una firma de software digital</strong>. Tú
              defines las misiones, los presupuestos y las reglas de negocio. Y mientras duermes, tu firma escribe,
              testea, depura y despliega el futuro.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <blockquote className="mt-14 text-center">
              <p className="font-disp text-3xl font-bold uppercase leading-tight tracking-tight text-[var(--dim)] md:text-5xl">
                El código es temporal.
              </p>
              <p className="font-disp text-4xl font-bold uppercase leading-tight tracking-tight text-[var(--amber)] md:text-6xl">
                La arquitectura es eterna.
              </p>
            </blockquote>
          </Reveal>

          <Reveal delay={280}>
            <div className="mx-auto mt-14 max-w-xl">
              <Panel className="px-6 py-5 text-center">
                <p className="font-mono text-[12px] tracking-[0.3em] text-[var(--ink)]">
                  FIN DEL DOCUMENTO MAESTRO <span className="caret text-[var(--amber)]">▮</span>
                </p>
                <div className="mt-4 flex justify-center">
                  <a
                    href="#manifiesto"
                    className="cursor-pointer border border-[var(--line-2)] px-5 py-2 font-mono text-[11px] tracking-[0.2em] text-[var(--muted)] transition-all hover:border-[var(--amber)] hover:text-[var(--amber)]"
                  >
                    ▲ VOLVER AL NÚCLEO
                  </a>
                </div>
              </Panel>
            </div>
          </Reveal>

          <footer className="mt-16 flex flex-col items-center gap-4 border-t border-[var(--line)] pt-8 text-center">
            <Logo className="h-8 w-8 opacity-80" />
            <p className="font-disp text-[14px] font-bold tracking-wide text-[var(--muted)]">
              ASEO<span className="text-[var(--amber)]">_OS</span> v2.0 · Autonomous Software Engineer OS
            </p>
            <p className="lbl">
              Chief Architect & Principal Engineer · 13 capítulos + manifiesto · Temporal — Neo4j — eBPF — Tree-sitter
            </p>
            <p className="font-mono text-[10px] text-[var(--dim)]">
              // ningún agente fue desconectado durante la redacción de este documento
            </p>
          </footer>
        </div>
      </section>
    </>
  );
}
