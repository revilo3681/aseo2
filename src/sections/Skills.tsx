import { Chip, Panel, Reveal, SectionHead, IcArrow, IcLock, IcCheck, IcX } from "../lib/fx";

const PASOS: { t: string; d: string; c: string }[] = [
  { t: "Detección", d: "El Backend Agent necesita generar facturas en PDF. No existe ningún Skill para eso.", c: "var(--amber)" },
  { t: "Investigación", d: "El Researcher busca en NPM, PyPI y GitHub. Encuentra 5 candidatos serios.", c: "var(--cyan)" },
  { t: "Evaluación", d: "Filtros: mantenimiento en el último año, licencia compatible, tests propios en sandbox, complejidad ciclomática.", c: "var(--red)" },
  { t: "Extracción", d: "La ganadora (pdfmake) genera un Skill Prompt a partir de su documentación y ejemplos.", c: "var(--violet)" },
  { t: "Registro", d: "Se guarda en el Skill Registry (Neo4j). Toda la organización ya sabe generar PDFs — para siempre.", c: "var(--green)" },
];

const REGISTRO: { lib: string; src: string; lic: string; score: string; st: "ACTIVO" | "EVALUANDO" | "DESCARTADO"; c: string }[] = [
  { lib: "pdfmake", src: "NPM", lic: "MIT", score: "9.4/10", st: "ACTIVO", c: "var(--green)" },
  { lib: "@react-pdf/renderer", src: "NPM", lic: "MIT", score: "8.7/10", st: "EVALUANDO", c: "var(--cyan)" },
  { lib: "pdfkit-legacy", src: "NPM", lic: "MIT", score: "—", st: "DESCARTADO", c: "var(--red)" },
];

export default function Skills() {
  return (
    <section id="cap-12" className="scroll-mt-28 border-t border-[var(--line)] px-5 py-20 md:px-10 xl:px-14">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          num="12"
          kicker="Auto-evolución controlada"
          title="El Skill System"
          lead="Un ingeniero senior no conoce todas las librerías del mundo: sabe encontrar la mejor, evaluarla y usarla. ASEO hace exactamente eso — y convierte cada descubrimiento en conocimiento permanente de la organización."
        />

        {/* ciclo de vida */}
        <div className="grid gap-3 md:grid-cols-5">
          {PASOS.map((p, i) => (
            <Reveal key={p.t} delay={i * 90}>
              <div className="group relative h-full border border-[var(--line)] bg-[rgba(13,21,32,0.6)] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--line-2)] hover:bg-[var(--panel)]">
                {i < PASOS.length - 1 && (
                  <IcArrow className="absolute -right-[13px] top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 text-[var(--dim)] md:block" />
                )}
                <p className="font-disp text-2xl font-bold" style={{ color: p.c }}>{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-2 font-disp text-[14px] font-bold uppercase tracking-wide text-[var(--ink)]">{p.t}</p>
                <p className="mt-1.5 text-[11.5px] leading-5 text-[var(--muted)]">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* skill registry */}
          <Reveal>
            <Panel className="p-0">
              <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--panel-2)] px-5 py-3">
                <p className="lbl !text-[var(--green)]">Skill Registry · categoría: PDF Generation</p>
                <Chip tone="green">Neo4j</Chip>
              </div>
              <div className="p-4">
                {REGISTRO.map((r, i) => (
                  <div key={r.lib} className={`flex flex-wrap items-center gap-x-5 gap-y-1.5 px-2 py-3 transition-colors hover:bg-[var(--panel)] ${i > 0 ? "border-t border-[var(--line)]" : ""}`}>
                    <span className="w-44 font-mono text-[13px] text-[var(--ink)]">{r.lib}</span>
                    <span className="font-mono text-[10.5px] text-[var(--dim)]">{r.src}</span>
                    <span className="font-mono text-[10.5px] text-[var(--muted)]">{r.lic}</span>
                    <span className="font-mono text-[11px] text-[var(--cyan)]">{r.score}</span>
                    <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] tracking-[0.15em]" style={{ color: r.c }}>
                      {r.st === "ACTIVO" && <IcCheck className="h-3.5 w-3.5" />}
                      {r.st === "DESCARTADO" && <IcX className="h-3.5 w-3.5" />}
                      {r.st}
                    </span>
                  </div>
                ))}
                <p className="mt-3 font-mono text-[10.5px] leading-5 text-[var(--dim)]">
                  // pdfkit-legacy: sin mantenimiento en 14 meses → descartado antes de tocar el sandbox.
                </p>
              </div>
            </Panel>
          </Reveal>

          {/* regla inquebrantable */}
          <Reveal delay={130}>
            <Panel className="h-full border-[rgba(226,96,90,0.5)] p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-[var(--red)] text-[var(--red)]">
                  <IcLock className="h-6 w-6" />
                </span>
                <div>
                  <p className="lbl !text-[var(--red)]">Regla inquebrantable</p>
                  <h3 className="mt-2 font-disp text-xl font-bold uppercase leading-tight tracking-wide text-[var(--ink)]">
                    La IA nunca modifica su propio código fuente
                  </h3>
                </div>
              </div>
              <p className="mt-5 text-[13.5px] leading-7 text-[var(--muted)]">
                Ni el código de ASEO ni sus prompts base pueden reescribirse sin{" "}
                <strong className="text-[var(--ink)]">aprobación explícita del humano</strong>. Si la IA descubre una
                forma más eficiente de hacer prompting, genera un PR hacia el repositorio de ASEO con el Humano como
                reviewer obligatorio.
              </p>
              <div className="mt-5 border border-[var(--line)] bg-[var(--panel-2)] p-4">
                <p className="font-mono text-[11px] text-[var(--dim)]">
                  $ git log --oneline aseo-core
                </p>
                <p className="mt-1 font-mono text-[11.5px] text-[var(--muted)]">
                  <span className="text-[var(--violet)]">PR #7</span> · "prompt de planificación v3 (−18% tokens)" ·{" "}
                  <span className="text-[var(--amber)]">awaiting-human-review</span>
                </p>
              </div>
              <p className="mt-4 text-[12px] leading-5 text-[var(--dim)]">
                Esto previene el <span className="text-[var(--red)]">Colapso por Auto-Modificación</span>: una IA que se
                reescribe su propia lógica de verificación termina aprobando código basura.
              </p>
            </Panel>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
