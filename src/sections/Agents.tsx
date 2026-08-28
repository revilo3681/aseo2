import { useState } from "react";
import { Chip, CodeBlock, Panel, Reveal, SectionHead } from "../lib/fx";

/* ================= CAP 2 · CEO + plantilla ================= */

type Agent = {
  code: string;
  name: string;
  role: string;
  tools: string[];
  perms: string;
  model: string;
  status: string;
  sc: string;
  task: string;
  color: string;
};

const AGENTS: Agent[] = [
  { code: "AR", name: "Architect", role: "Diseña sistemas, crea ADRs, define contratos de API", tools: ["RepoMap", "Neo4j", "Diagramas"], perms: "Read Code · Write Docs", model: "Claude Opus / o1", status: "RAZONANDO", sc: "var(--violet)", task: "ADR-043 · idempotencia en colas de pago", color: "var(--violet)" },
  { code: "BE", name: "Backend Eng.", role: "Escribe lógica de negocio, APIs y queries", tools: ["AST Editor", "Terminal", "Git"], perms: "Read/Write Code · Run Tests", model: "DeepSeek-V4 / GLM-5.2", status: "CODIFICANDO", sc: "var(--green)", task: "Webhook de Stripe con cola idempotente", color: "var(--green)" },
  { code: "FE", name: "Frontend Eng.", role: "Crea UI, gestiona estado y accesibilidad", tools: ["AST Editor", "Browser", "Storybook"], perms: "Read/Write Code · Run Tests", model: "GLM-4.7-Flash / Qwen-2.5-Coder", status: "VERIFICANDO", sc: "var(--cyan)", task: "Estado del checkout con optimistic updates", color: "var(--cyan)" },
  { code: "QA", name: "QA Engineer", role: "Escribe tests, muta código, valida coverage", tools: ["Test Runners", "Mutation Tools"], perms: "Run Tests · Read Code", model: "Modelo local (barato y rápido)", status: "MUTANDO", sc: "var(--amber)", task: "Mutation testing del módulo de facturación", color: "var(--amber)" },
  { code: "DO", name: "DevOps / SRE", role: "CI/CD, Docker, Terraform, monitoring", tools: ["Docker", "K8s", "Cloud APIs"], perms: "Deploy Staging · Read Logs", model: "Claude Sonnet", status: "EN ESPERA", sc: "var(--dim)", task: "Terraform del entorno de staging", color: "var(--blue)" },
  { code: "SE", name: "Security Eng.", role: "Escanea vulnerabilidades, revisa secrets", tools: ["Semgrep", "Trivy", "OWASP ZAP"], perms: "Read Only + Reports", model: "Modelo local especializado", status: "ESCANEANDO", sc: "var(--red)", task: "Semgrep + Trivy sobre el último commit", color: "var(--red)" },
  { code: "RE", name: "Researcher", role: "Lee docs oficiales, busca en GitHub / arXiv", tools: ["Browser", "Search API"], perms: "Read Only (Internet)", model: "MiniMax-M3 · contexto 1M", status: "LEYENDO", sc: "var(--cyan)", task: "Docs de Stripe Billing · 412 páginas", color: "var(--cyan)" },
  { code: "CR", name: "Critic Agent", role: "Revisa PRs, veta código, busca bugs lógicos", tools: ["AST Diff", "Test Results"], perms: "Read Only + VETO", model: "Claude Opus", status: "VETANDO", sc: "var(--amber)", task: "PR #42 · caza de bugs lógicos en concurrencia", color: "var(--amber)" },
];

function HexGlyph({ code, color }: { code: string; color: string }) {
  return (
    <svg viewBox="0 0 44 44" className="h-10 w-10 shrink-0" aria-hidden>
      <path d="M22 3 39 12.5v19L22 41 5 31.5v-19z" fill="rgba(13,21,32,0.8)" stroke={color} strokeWidth="1.6" />
      <text x="22" y="27" textAnchor="middle" fontFamily="Chakra Petch, sans-serif" fontWeight="700" fontSize="13" fill={color}>
        {code}
      </text>
    </svg>
  );
}

function Roster() {
  const [open, setOpen] = useState<string | null>("BE");
  return (
    <div className="border border-[var(--line)]">
      {AGENTS.map((a, i) => {
        const on = open === a.code;
        return (
          <Reveal key={a.code} delay={i * 40}>
            <div className={`border-[var(--line)] transition-colors ${i > 0 ? "border-t" : ""} ${on ? "bg-[var(--panel)]" : "bg-[rgba(13,21,32,0.55)] hover:bg-[var(--panel-2)]"}`}>
              <button
                onClick={() => setOpen(on ? null : a.code)}
                className="flex w-full cursor-pointer items-center gap-4 px-4 py-3.5 text-left"
                aria-expanded={on}
              >
                <HexGlyph code={a.code} color={a.color} />
                <span className="min-w-0 flex-1">
                  <span className="block font-disp text-[15px] font-semibold uppercase tracking-wide text-[var(--ink)]">
                    {a.name}
                  </span>
                  <span className="block truncate text-[12.5px] text-[var(--muted)]">{a.role}</span>
                </span>
                <span className="hidden md:block"><Chip tone="dim">{a.model}</Chip></span>
                <span className="hidden items-center gap-2 sm:flex">
                  <span className="led h-1.5 w-1.5 rounded-full" style={{ background: a.sc }} />
                  <span className="font-mono text-[10px] tracking-[0.15em]" style={{ color: a.sc }}>{a.status}</span>
                </span>
                <span className={`font-mono text-lg transition-transform duration-300 ${on ? "rotate-45 text-[var(--amber)]" : "text-[var(--dim)]"}`}>+</span>
              </button>
              {on && (
                <div className="pop grid gap-4 border-t border-[var(--line)] px-4 py-4 md:grid-cols-3 md:px-[4.5rem]">
                  <div>
                    <p className="lbl mb-2 !text-[9.5px]">Herramientas</p>
                    <div className="flex flex-wrap gap-1.5">
                      {a.tools.map((t) => <Chip key={t} tone="cyan">{t}</Chip>)}
                    </div>
                  </div>
                  <div>
                    <p className="lbl mb-2 !text-[9.5px]">Permisos (RBAC)</p>
                    <p className="font-mono text-[12px] text-[var(--amber)]">{a.perms}</p>
                  </div>
                  <div>
                    <p className="lbl mb-2 !text-[9.5px]">Tarea actual</p>
                    <p className="font-mono text-[12px] text-[var(--ink)]">{a.task}</p>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

const WORKFLOW_PY = `from temporalio import workflow
from datetime import timedelta

@workflow.defn
class AutonomousMissionWorkflow:
    def __init__(self):
        self.task_dag = None
        self.budget_approved = False

    @workflow.run
    async def run(self, mission_id: str, objective: str):
        # 1. PLANIFICACION — puede tardar horas; Temporal guarda checkpoints
        analysis = await workflow.execute_activity(
            analyze_and_plan_mission, args=[objective],
            start_to_close_timeout=timedelta(hours=2),
        )
        self.task_dag = analysis.task_dag

        # 2. EJECUCION PARALELA CONTROLADA (hasta 5 agentes)
        while not self.task_dag.is_complete():
            ready = self.task_dag.get_ready_tasks()[:5]
            results = await asyncio.gather(*[
                workflow.execute_child_workflow(
                    AgentTaskWorkflow.run, args=[t], id=f"task-{t.id}")
                for t in ready
            ], return_exceptions=True)

            # 3. AUTOCORRECCION + ACTUALIZACION DE MEMORIA
            for task, res in zip(ready, results):
                if isinstance(res, Exception):
                    await workflow.execute_activity(
                        handle_agent_failure, args=[task, str(res)])
                    self.task_dag.mark_blocked(task.id)
                else:
                    self.task_dag.mark_complete(task.id, res.evidence_hash)
                    await workflow.execute_activity(
                        update_knowledge_graph, args=[task, res])

            # 4. BUDGET GOVERNOR — espera una senal humana si se agota
            budget = await workflow.execute_activity(
                check_budget, args=[mission_id])
            if budget.exceeded:
                await workflow.wait_condition(
                    lambda: self.budget_approved)

        return "Mision completada y verificada"`;

export default function Agents() {
  return (
    <>
      {/* ============ CAPÍTULO 2 ============ */}
      <section id="cap-2" className="scroll-mt-28 border-t border-[var(--line)] px-5 py-20 md:px-10 xl:px-14">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            num="02"
            kicker="Sistema multi-agente"
            title="El Engineering CEO"
            lead="Basado en MASAI (Microsoft) y Anthropic Multi-Agent: el sistema no es un super-prompt, es una jerarquía corporativa digital. El CEO no escribe código — gestiona recursos, descompone problemas y mitiga riesgos."
          />

          <div className="grid gap-8 lg:grid-cols-2">
            <Reveal>
              <Panel className="h-full p-6">
                <p className="lbl mb-4 !text-[var(--amber)]">Ciclo de despacho de una misión</p>
                <p className="mb-5 border-l-2 border-[var(--cyan)] pl-3 font-mono text-[12.5px] text-[var(--cyan)]">
                  &gt; “Construye un SaaS de gestión de gimnasios con cobros recurrentes”
                </p>
                <ol className="space-y-4">
                  {[
                    ["Consulta el Knowledge Graph", "¿Ya existen componentes de Stripe Billing o Auth0 en otros proyectos de la organización?"],
                    ["Genera el Task DAG", "Grafo acíclico dirigido con dependencias reales entre tareas, no una lista plana."],
                    ["Asigna presupuestos", "Tokens y tiempo por tarea. El Budget Governor vigila cada gasto en tiempo real."],
                    ["Despacha workflows", "Cada tarea viaja a un agente especializado como workflow durable de Temporal."],
                  ].map(([t, d], i) => (
                    <li key={t} className="flex gap-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-[var(--amber)] font-disp text-[12px] font-bold text-[var(--amber)]">
                        {i + 1}
                      </span>
                      <span>
                        <span className="block font-disp text-[14px] font-semibold text-[var(--ink)]">{t}</span>
                        <span className="block text-[12.5px] leading-5 text-[var(--muted)]">{d}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </Panel>
            </Reveal>

            <Reveal delay={120}>
              <Panel className="h-full p-6">
                <p className="lbl mb-4 !text-[var(--red)]">Manejo de bloqueos</p>
                <p className="text-[14px] leading-7 text-[var(--muted)]">
                  Si el <strong className="text-[var(--ink)]">Backend Agent</strong> y el{" "}
                  <strong className="text-[var(--ink)]">Database Agent</strong> entran en conflicto de esquema, el CEO
                  interviene como árbitro:
                </p>
                <div className="mt-5 space-y-0 font-mono text-[12px]">
                  {[
                    ["detecta conflicto de esquema en tabla payments", "var(--red)"],
                    ["analiza trade-offs de ambas propuestas", "var(--amber)"],
                    ["toma la decisión y emite el ADR-044", "var(--violet)"],
                    ["desbloquea a ambos agentes con el contrato firmado", "var(--green)"],
                  ].map(([t, c], i) => (
                    <div key={i} className="flex items-center gap-3 border border-[var(--line)] bg-[var(--panel-2)] px-3 py-2.5 odd:translate-x-0 [&+&]:-mt-px">
                      <span style={{ color: c }}>▸</span>
                      <span className="text-[var(--ink)]">{t}</span>
                      {i < 3 && <span className="ml-auto text-[var(--dim)]">↓</span>}
                    </div>
                  ))}
                </div>
                <p className="mt-5 font-mono text-[11px] leading-5 text-[var(--dim)]">
                  // Cada decisión queda registrada como Architecture Decision Record: la organización aprende de sus
                  propios árbitrajes.
                </p>
              </Panel>
            </Reveal>
          </div>

          <Reveal className="mt-12">
            <div className="mb-4 flex items-end justify-between">
              <h3 className="font-disp text-xl font-bold uppercase tracking-wide text-[var(--ink)]">
                Plantilla de agentes especializados
              </h3>
              <span className="lbl hidden sm:block">8 roles · click para expandir expediente</span>
            </div>
          </Reveal>
          <Roster />
        </div>
      </section>

      {/* ============ CAPÍTULO 3 ============ */}
      <section id="cap-3" className="scroll-mt-28 border-t border-[var(--line)] px-5 py-20 md:px-10 xl:px-14">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            num="03"
            kicker="Temporal.io"
            title="Ejecución duradera"
            lead="Si se cierra la terminal, la API devuelve un 500 o el servidor se reinicia, el agente actual muere y pierde su memoria de trabajo. Con Temporal, un agente puede trabajar 72 horas seguidas en una migración: cada paso queda checkpointeado en una base de datos externa."
          />

          <div className="grid gap-8 lg:grid-cols-5">
            <Reveal className="lg:col-span-3">
              <CodeBlock title="autonomous_mission_workflow.py" lang="PYTHON" code={WORKFLOW_PY} />
            </Reveal>

            <div className="space-y-6 lg:col-span-2">
              <Reveal delay={100}>
                <Panel className="p-5">
                  <p className="lbl mb-3 !text-[var(--cyan)]">Por qué es inmortal</p>
                  <ul className="space-y-3 text-[13px] leading-6 text-[var(--muted)]">
                    <li className="flex gap-3"><span className="text-[var(--cyan)]">▸</span><span><strong className="text-[var(--ink)]">Checkpoints automáticos:</strong> si el servidor se incendia en la fase 3, al reiniciar Temporal sabe que ya planificamos.</span></li>
                    <li className="flex gap-3"><span className="text-[var(--cyan)]">▸</span><span><strong className="text-[var(--ink)]">Señales externas:</strong> el workflow se pausa y espera la aprobación humana de presupuesto sin consumir recursos.</span></li>
                    <li className="flex gap-3"><span className="text-[var(--cyan)]">▸</span><span><strong className="text-[var(--ink)]">Child workflows:</strong> cada tarea de agente es un workflow hijo independiente y reintentable.</span></li>
                  </ul>
                </Panel>
              </Reveal>

              <Reveal delay={200}>
                <Panel className="p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="lbl !text-[var(--red)]">Watchdog · anti-loop</p>
                    <Chip tone="red">σ &gt; 4.2</Chip>
                  </div>
                  <div className="space-y-1.5 font-mono text-[11px] leading-5">
                    <p className="text-[var(--muted)]">[14:32:07] QA Agent — intento <span className="text-[var(--red)]">41/50</span> npm install pdf-lib → FAIL</p>
                    <p className="text-[var(--muted)]">[14:32:09] WATCHDOG: varianza excedida → <span className="text-[var(--red)]">SIGKILL wf-8841</span></p>
                    <p className="text-[var(--muted)]">[14:32:09] git reset --hard <span className="text-[var(--amber)]">8f4a2b</span> → checkpoint restaurado</p>
                    <p className="text-[var(--muted)]">[14:32:10] reasignado → <span className="text-[var(--violet)]">Architect Agent</span> (ctx: historial de fallos)</p>
                  </div>
                  <p className="mt-4 border-t border-[var(--line)] pt-3 text-[12px] leading-5 text-[var(--dim)]">
                    El watchdog mata el bucle, restaura el último checkpoint válido y entrega el historial completo de
                    fallos al Architect para replantear la estrategia.
                  </p>
                </Panel>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
