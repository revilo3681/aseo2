import { Chip, CountUp, Panel, Reveal } from "../lib/fx";

const PASOS: [string, string, string][] = [
  ["Contexto", "Lee la documentación y el código base antes de tocar nada.", "var(--cyan)"],
  ["Planificación", "Formula una hipótesis arquitectónica verificable.", "var(--cyan)"],
  ["AST", "Escribe código modificando estructuras, no escupiendo texto.", "var(--amber)"],
  ["Sandbox", "Ejecuta el código en un entorno aislado y desechable.", "var(--amber)"],
  ["Autocorrección", "Lee los errores, depura y corrige su propio trabajo.", "var(--green)"],
  ["Verificación", "Escribe pruebas para no romper nada mañana.", "var(--green)"],
  ["Memoria", "Documenta por qué tomó cada decisión (ADRs).", "var(--violet)"],
  ["DevOps", "Despliega, monitorea y responde ante producción.", "var(--violet)"],
];

const STATS: { v: number; suf: string; label: string }[] = [
  { v: 5, suf: "", label: "planos desacoplados" },
  { v: 11, suf: "", label: "agentes especializados" },
  { v: 6, suf: "", label: "fases de construcción" },
  { v: 24, suf: "", label: "semanas de roadmap" },
  { v: 72, suf: "h", label: "autonomía objetivo" },
];

export default function Manifesto() {
  return (
    <section id="manifiesto" className="relative scroll-mt-28 px-5 pb-16 pt-12 md:px-10 md:pt-16 xl:px-14">
      {/* cruz blueprint decorativa */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-6 hidden -translate-x-1/2 font-mono text-[10px] tracking-[0.4em] text-[var(--dim)] lg:block">
        + ─── DOCTRINA-MASTER/ASEO-V2.0 ─── +
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.12fr_0.88fr]">
          {/* -------- columna izquierda -------- */}
          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] tracking-[0.28em] text-[var(--amber)]">[ MANIFIESTO ]</span>
                <span className="h-px w-24 bg-[var(--line-2)]" />
                <span className="lbl">Versión 2.0 · Definitiva</span>
              </div>
              <h1 className="mt-6 font-disp font-bold uppercase leading-[0.98] tracking-tight">
                <span className="ml block text-5xl text-[var(--ink)] md:text-7xl"><span>El fin del</span></span>
                <span className="ml block text-5xl text-[var(--amber)] md:text-7xl"><span style={{ transitionDelay: "120ms" }}>“chatbot que</span></span>
                <span className="ml block text-5xl text-[var(--ink)] md:text-7xl"><span style={{ transitionDelay: "240ms" }}>programa”</span></span>
              </h1>
            </Reveal>

            <Reveal delay={150}>
              <p className="mt-7 max-w-xl text-[15.5px] leading-8 text-[var(--muted)]">
                No estamos construyendo una herramienta de autocompletado, ni un asistente de chat, ni un IDE con
                esteroides. Estamos construyendo una{" "}
                <strong className="font-semibold text-[var(--ink)]">
                  Organización de Ingeniería de Software Autónoma (ASEO)
                </strong>
                : una entidad digital con identidad, memoria, razonamiento estructural, ejecución duradera y{" "}
                <strong className="font-semibold text-[var(--amber)]">responsabilidad criptográfica</strong> sobre su
                trabajo.
              </p>
            </Reveal>

            <Reveal delay={250}>
              <Panel className="mt-8 border-l-2 !border-l-[var(--amber)] p-5">
                <p className="font-disp text-lg font-semibold leading-snug text-[var(--ink)] md:text-xl">
                  Si una IA no puede completar el ciclo entero —sin intervención humana, durante días— y recordar lo
                  que hizo el mes pasado…
                </p>
                <p className="mt-2 font-mono text-[13px] text-[var(--red)]">
                  &gt; no es un ingeniero: es un loro que genera código._
                </p>
              </Panel>
            </Reveal>

            <Reveal delay={330}>
              <div className="mt-8">
                <p className="lbl mb-3">Validado contra el estado del arte</p>
                <div className="flex flex-wrap gap-2">
                  {["MASAI · Microsoft", "Anthropic Multi-Agent", "OpenHands", "SWE-Agent", "AutoCodeRover", "Temporal.io"].map((v) => (
                    <Chip key={v} tone="cyan">{v}</Chip>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <div className="mt-8 grid grid-cols-3 gap-px border border-[var(--line)] bg-[var(--line)]">
                {[
                  ["Autor", "Chief Architect & Principal Engineer"],
                  ["Extensión", "Manual técnico exhaustivo"],
                  ["Contrato", "IA contratada como CTO + equipo completo"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-[var(--panel-2)] px-3 py-2.5">
                    <p className="lbl !text-[9px]">{k}</p>
                    <p className="mt-1 font-mono text-[11px] leading-4 text-[var(--ink)]">{v}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* -------- columna derecha: ciclo -------- */}
          <div>
            <Reveal delay={200}>
              <Panel className="p-6">
                <div className="mb-5 flex items-center justify-between">
                  <p className="lbl !text-[var(--amber)]">El ciclo del ingeniero humano</p>
                  <span className="font-mono text-[10px] text-[var(--dim)]">8 fases · 0 atajos</span>
                </div>
                <ol className="relative">
                  <span aria-hidden className="absolute bottom-3 left-[15px] top-3 w-px bg-[var(--line-2)]" />
                  {PASOS.map(([t, d, c], i) => (
                    <li key={t} className="group relative flex gap-4 py-[9px] transition-transform duration-300 hover:translate-x-1.5">
                      <span
                        className="z-10 flex h-8 w-8 shrink-0 items-center justify-center border bg-[var(--bg)] font-disp text-[13px] font-bold transition-colors"
                        style={{ borderColor: c, color: c }}
                      >
                        {i + 1}
                      </span>
                      <span>
                        <span className="block font-disp text-[14.5px] font-semibold uppercase tracking-wide text-[var(--ink)]">
                          {t}
                        </span>
                        <span className="block text-[12.5px] leading-5 text-[var(--muted)]">{d}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="mt-4 border-t border-[var(--line)] pt-3 font-mono text-[11px] leading-5 text-[var(--dim)]">
                  // Si la IA no ejecuta este ciclo completo, ASEO la rechaza como "ingeniero".
                </p>
              </Panel>
            </Reveal>
          </div>
        </div>

        {/* -------- franja de métricas -------- */}
        <Reveal delay={120}>
          <div className="mt-14 grid grid-cols-2 gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-5">
            {STATS.map((s) => (
              <div key={s.label} className="group bg-[var(--panel-2)] px-4 py-5 text-center transition-colors hover:bg-[var(--panel)]">
                <p className="font-disp text-4xl font-bold text-[var(--amber)] transition-transform duration-300 group-hover:-translate-y-1">
                  <CountUp to={s.v} suffix={s.suf} />
                </p>
                <p className="lbl mt-1.5 !text-[9.5px]">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 flex justify-center">
          <a href="#cap-1" className="group flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-[var(--dim)] transition-colors hover:text-[var(--amber)]">
            <span className="led inline-block text-[var(--amber)]">▼</span>
            INSPECCIONAR LOS 5 PLANOS
          </a>
        </div>
      </div>
    </section>
  );
}
