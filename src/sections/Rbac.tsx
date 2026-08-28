import { useEffect, useState } from "react";
import { Chip, Panel, Reveal, SectionHead, IcCheck, IcX, IcLock, IcFlag } from "../lib/fx";

/* ================= CAP 10 · RBAC ================= */

type Cell = "yes" | "no" | "lock";
type Row = { action: string; cells: (Cell | { v: Cell; note: string })[] };

const ROWS: Row[] = [
  { action: "Leer código", cells: ["yes", "yes", "yes", "yes"] },
  { action: "Escribir código", cells: ["yes", "no", "no", "yes"] },
  { action: "Ejecutar tests", cells: ["yes", "yes", "no", "yes"] },
  { action: "Crear rama Git", cells: ["yes", "yes", "no", "yes"] },
  { action: "Merge a main", cells: [{ v: "no", note: "requiere Critic" }, "no", "no", { v: "yes", note: "auto si Critic aprueba" }] },
  { action: "Deploy a staging", cells: ["no", "yes", "no", "yes"] },
  { action: "Deploy a producción", cells: ["lock", "lock", "lock", "lock"] },
  { action: "Borrar base de datos", cells: ["lock", "lock", "lock", "lock"] },
  { action: "Pagar API / AWS", cells: ["lock", "lock", "lock", "lock"] },
];

function CellIcon({ c }: { c: Cell | { v: Cell; note: string } }) {
  const v = typeof c === "string" ? c : c.v;
  const note = typeof c === "string" ? null : c.note;
  return (
    <span className="inline-flex flex-col items-center gap-0.5">
      {v === "yes" && <IcCheck className="h-4 w-4 text-[var(--green)]" />}
      {v === "no" && <IcX className="h-4 w-4 text-[var(--red)] opacity-80" />}
      {v === "lock" && <IcLock className="h-4 w-4 text-[var(--amber)]" />}
      {note && <span className="font-mono text-[8.5px] leading-3 text-[var(--dim)]">{note}</span>}
    </span>
  );
}

/* ---------- Approval Gateway interactivo ---------- */
type GState = "idle" | "running" | "done" | "denied";

function Gateway() {
  const [st, setSt] = useState<GState>("idle");
  const [ts, setTs] = useState("");
  useEffect(() => {
    if (st !== "running") return;
    const t = window.setTimeout(() => {
      setTs(new Date().toISOString().slice(11, 19));
      setSt("done");
    }, 1700);
    return () => window.clearTimeout(t);
  }, [st]);

  return (
    <Panel className="p-5">
      <div className="flex items-center justify-between">
        <p className="lbl !text-[var(--amber)]">Approval Gateway · solicitud #DG-114</p>
        <Chip tone={st === "done" ? "green" : st === "denied" ? "red" : st === "running" ? "cyan" : "amber"}>
          {st === "idle" ? "PENDIENTE" : st === "running" ? "EJECUTANDO" : st === "done" ? "AUTORIZADO" : "DENEGADO"}
        </Chip>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-px border border-[var(--line)] bg-[var(--line)] font-mono text-[11px]">
        {[
          ["cambios", "12 archivos · 3 servicios"],
          ["riesgo", "MEDIO · scoring 4/10"],
          ["rollback", "armado · snapshot db-2201"],
        ].map(([k, v]) => (
          <div key={k} className="bg-[var(--panel-2)] px-3 py-2.5">
            <p className="lbl !text-[8.5px]">{k}</p>
            <p className="mt-1 text-[var(--ink)]">{v}</p>
          </div>
        ))}
      </div>

      <p className="mt-4 text-[12.5px] leading-6 text-[var(--muted)]">
        Deployment Manifest generado por el <strong className="text-[var(--ink)]">DevOps Agent</strong>: qué va a
        cambiar, riesgos medidos y plan de rollback. El reporte del Critic Agent y los tests en verde viajan adjuntos
        en la push notification.
      </p>

      {st === "idle" && (
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={() => setSt("running")}
            className="flex-1 cursor-pointer border-2 border-[var(--green)] bg-[rgba(62,207,142,0.12)] py-3.5 font-disp text-[15px] font-bold uppercase tracking-[0.14em] text-[var(--green)] transition-all hover:bg-[rgba(62,207,142,0.25)] hover:tracking-[0.2em]"
          >
            ✓ Aprobar deploy a producción
          </button>
          <button
            onClick={() => setSt("denied")}
            className="cursor-pointer border border-[var(--red)] px-6 py-3.5 font-disp text-[13px] font-bold uppercase tracking-[0.14em] text-[var(--red)] transition-colors hover:bg-[rgba(226,96,90,0.12)]"
          >
            Denegar
          </button>
        </div>
      )}

      {st === "running" && (
        <div className="pop mt-5 border border-[var(--cyan)] bg-[rgba(86,184,217,0.07)] p-4 text-center">
          <p className="font-mono text-[12px] text-[var(--cyan)]">inyectando señal APPROVE_DEPLOY en Temporal…</p>
          <div className="mx-auto mt-3 h-1 w-48 overflow-hidden bg-[var(--line)]">
            <div className="h-full w-1/2 animate-[tickerX_1.2s_linear_infinite] bg-[var(--cyan)]" />
          </div>
        </div>
      )}

      {st === "done" && (
        <div className="pop mt-5 border border-[var(--green)] bg-[rgba(62,207,142,0.08)] p-4">
          <p className="font-mono text-[12px] text-[var(--green)]">
            ✓ señal APPROVE_DEPLOY → workflow wf-2026-0115 · {ts} UTC
          </p>
          <p className="mt-1.5 font-mono text-[11px] text-[var(--muted)]">
            CI/CD final en marcha · el DevOps Agent despliega con rollback armado.
          </p>
          <button onClick={() => setSt("idle")} className="mt-3 cursor-pointer font-mono text-[10px] tracking-[0.2em] text-[var(--dim)] underline-offset-4 hover:text-[var(--muted)] hover:underline">
            ↺ SIMULAR OTRA SOLICITUD
          </button>
        </div>
      )}

      {st === "denied" && (
        <div className="pop mt-5 border border-[var(--red)] bg-[rgba(226,96,90,0.07)] p-4">
          <p className="font-mono text-[12px] text-[var(--red)]">⨯ solicitud denegada por el humano</p>
          <p className="mt-1.5 font-mono text-[11px] text-[var(--muted)]">
            el DevOps Agent vuelve a staging y registra el veto en el Knowledge Graph.
          </p>
          <button onClick={() => setSt("idle")} className="mt-3 cursor-pointer font-mono text-[10px] tracking-[0.2em] text-[var(--dim)] underline-offset-4 hover:text-[var(--muted)] hover:underline">
            ↺ REINTENTAR
          </button>
        </div>
      )}
    </Panel>
  );
}

/* ================= CAP 11 · ROADMAP ================= */

const FASES = [
  { n: 1, weeks: "Semanas 1–4", t: "El Núcleo", obj: "Un agente que edita un archivo vía AST y corre un test en Docker.", stack: ["Python", "FastAPI", "Tree-sitter", "Docker SDK", "OpenAI API"], hito: "“Crea una API en FastAPI que sume 2+2” → código escrito, pytest verde, resultado devuelto." },
  { n: 2, weeks: "Semanas 5–8", t: "La Memoria y el Grafo", obj: "El agente recuerda el proyecto y entiende dependencias.", stack: ["Neo4j", "Qdrant", "Context Compiler"], hito: "Clona un repo de 50.000 líneas, lo indexa y responde preguntas de arquitectura sin alucinar." },
  { n: 3, weeks: "Semanas 9–12", t: "Orquestación y Durabilidad", obj: "Múltiples agentes en paralelo sin matarse entre sí.", stack: ["Temporal.io", "NATS", "Ray"], hito: "El CEO descompone una misión de 20 tareas y resuelve merge conflicts automáticamente." },
  { n: 4, weeks: "Semanas 13–16", t: "Verificación y Anti-Fake", obj: "Garantía matemática de calidad.", stack: ["Stryker", "Semgrep", "Evidence Ledger"], hito: "Rechazo automático si el coverage baja de 85% o si los tests son vulnerables a mutaciones." },
  { n: 5, weeks: "Semanas 17–20", t: "UI, PWA y Drive", obj: "La experiencia de una agencia de software.", stack: ["Next.js", "React Flow", "Tailwind", "Drive API"], hito: "El usuario crea una misión desde su iPhone y recibe el PDF final en su Drive." },
  { n: 6, weeks: "Semanas 21–24", t: "Auto-Mejora y Skill Discovery", obj: "La IA aprende de GitHub.", stack: ["GitHub API", "Sandbox de Evaluación"], hito: "El Researcher detecta una librería trending, la evalúa en sandbox y la registra en el Skill Marketplace." },
];

export default function Rbac() {
  return (
    <>
      {/* ============ CAPÍTULO 10 ============ */}
      <section id="cap-10" className="scroll-mt-28 border-t border-[var(--line)] px-5 py-20 md:px-10 xl:px-14">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            num="10"
            kicker="Zero Trust · Human-in-the-loop"
            title="RBAC & Approval Gateway"
            lead="La IA no tiene permisos de root sobre tu empresa. Cada acción está tasada en una matriz de permisos estricta, y lo destructivo o financiero pasa siempre por el bolsillo del humano."
          />

          <Reveal>
            <div className="overflow-x-auto border border-[var(--line)]">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="bg-[var(--panel-2)]">
                    <th className="px-4 py-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[var(--muted)]">Acción</th>
                    {["Backend Agent", "DevOps Agent", "CEO Agent", "Humano (Admin)"].map((h) => (
                      <th key={h} className="px-4 py-3 text-center font-mono text-[10.5px] uppercase tracking-[0.15em] text-[var(--muted)]">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((r, i) => (
                    <tr key={r.action} className={`transition-colors hover:bg-[var(--panel)] ${i > 0 ? "border-t border-[var(--line)]" : ""} ${r.cells[0] === "lock" ? "bg-[rgba(240,166,63,0.035)]" : ""}`}>
                      <td className="px-4 py-3 font-disp text-[13px] font-semibold text-[var(--ink)]">
                        {r.action}
                        {r.cells[0] === "lock" && <span className="ml-2 font-mono text-[9px] tracking-widest text-[var(--amber)]">REQUIERE APROBACIÓN</span>}
                      </td>
                      {r.cells.map((c, j) => (
                        <td key={j} className="px-4 py-3 text-center"><CellIcon c={c} /></td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div>
                <h3 className="font-disp text-xl font-bold uppercase tracking-wide text-[var(--ink)]">El circuito de aprobación</h3>
                <ol className="mt-4 space-y-3">
                  {[
                    "El DevOps Agent termina staging y genera el Deployment Manifest.",
                    "Push notification al móvil (PWA) + mensaje a Slack/Email.",
                    "El humano revisa el reporte del Critic y los tests en verde.",
                    "Un botón inyecta la señal en el workflow de Temporal.io.",
                  ].map((s, i) => (
                    <li key={i} className="flex items-start gap-3 border border-[var(--line)] bg-[rgba(13,21,32,0.6)] px-4 py-3 transition-colors hover:border-[var(--line-2)]">
                      <span className="font-disp text-lg font-bold text-[var(--amber)]">{i + 1}</span>
                      <span className="text-[13px] leading-5 text-[var(--muted)]">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
            <Reveal delay={130}>
              <Gateway />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ CAPÍTULO 11 ============ */}
      <section id="cap-11" className="scroll-mt-28 border-t border-[var(--line)] px-5 py-20 md:px-10 xl:px-14">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            num="11"
            kicker="24 semanas · 6 fases"
            title="Roadmap de implementación"
            lead="No se construye en un fin de semana: es un proyecto de ingeniería de nivel empresarial. Cada fase termina en un hito demostrable, no en una promesa."
          />

          <div className="relative ml-2 border-l border-[var(--line-2)] pl-6 md:ml-6 md:pl-10">
            {FASES.map((f, i) => (
              <Reveal key={f.n} delay={i * 80}>
                <div className="group relative pb-10 last:pb-0">
                  <span className="absolute -left-[31px] top-1 flex h-5 w-5 items-center justify-center border border-[var(--amber)] bg-[var(--bg)] transition-all duration-300 group-hover:bg-[var(--amber)] md:-left-[47px]">
                    <span className="h-1.5 w-1.5 bg-[var(--amber)] transition-colors group-hover:bg-[var(--bg)]" />
                  </span>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="font-disp text-2xl font-bold text-[var(--amber)]">FASE {f.n}</span>
                    <span className="font-mono text-[11px] tracking-widest text-[var(--dim)]">{f.weeks}</span>
                    <span className="font-disp text-lg font-bold uppercase tracking-wide text-[var(--ink)]">{f.t}</span>
                  </div>
                  <p className="mt-2 max-w-2xl text-[13.5px] leading-6 text-[var(--muted)]">{f.obj}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {f.stack.map((s) => <Chip key={s} tone="cyan">{s}</Chip>)}
                  </div>
                  <div className="mt-4 flex max-w-2xl items-start gap-3 border border-[var(--line)] border-l-2 !border-l-[var(--green)] bg-[var(--panel-2)] px-4 py-3 transition-colors hover:border-[var(--line-2)]">
                    <IcFlag className="mt-0.5 h-4 w-4 shrink-0 text-[var(--green)]" />
                    <p className="text-[12.5px] leading-5 text-[var(--muted)]">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--green)]">HITO → </span>
                      {f.hito}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
