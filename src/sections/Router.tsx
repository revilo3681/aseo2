import { useEffect, useState } from "react";
import { Chip, Panel, Reveal, SectionHead, IcArrow, IcPhone, IcDoc, useReduced } from "../lib/fx";

/* ================= CAP 8 · MODEL ROUTER ================= */

const ROUTES: { cat: string; desc: string; chain: { m: string; tag?: string }[]; c: string; meta: string }[] = [
  { cat: "critical_reasoning", desc: "Arquitectura, ADRs, debugging complejo", chain: [{ m: "anthropic/claude-opus-4", tag: "primary" }, { m: "openai/o1", tag: "fallback" }], c: "var(--violet)", meta: "timeout 120s · 64k tokens" },
  { cat: "code_generation", desc: "Implementación masiva de features", chain: [{ m: "zai/glm-5.2", tag: "primary" }, { m: "deepseek/deepseek-v4-284b" }, { m: "ollama/qwen-2.5-coder-32b", tag: "local" }], c: "var(--green)", meta: "SWE-bench class" },
  { cat: "routine_coding", desc: "Boilerplate, tests simples, refactors", chain: [{ m: "local/vllm/llama-3.1-70b", tag: "primary" }, { m: "zai/glm-4.7-flash" }], c: "var(--cyan)", meta: "rápido · gratis · privado" },
  { cat: "lightweight", desc: "Clasificación, resúmenes, extracción AST", chain: [{ m: "local/ollama/llama-3.2-3b", tag: "primary" }], c: "var(--muted)", meta: "< 200ms por llamada" },
  { cat: "research", desc: "PDFs, docs de 500 páginas, repos enteros", chain: [{ m: "minimax/minimax-m3", tag: "primary" }], c: "var(--amber)", meta: "contexto 1M–2M tokens" },
];

function BudgetGovernor() {
  const [budget, setBudget] = useState(50);
  const [spent, setSpent] = useState(31);
  const pct = Math.min(150, (spent / budget) * 100);
  const mode = pct > 80 ? "PAUSADO" : pct >= 60 ? "MODO AHORRO" : "NOMINAL";
  const mc = pct > 80 ? "var(--red)" : pct >= 60 ? "var(--amber)" : "var(--green)";

  return (
    <Panel className="p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="lbl !text-[var(--amber)]">Budget Governor · misión “Gym SaaS”</p>
        <span className="flex items-center gap-2 font-mono text-[11px]" style={{ color: mc }}>
          <span className="led h-1.5 w-1.5 rounded-full" style={{ background: mc }} />
          {mode}
        </span>
      </div>

      <div className="mt-5 flex items-end justify-between">
        <p className="font-disp text-4xl font-bold text-[var(--ink)]">
          ${spent.toFixed(2)}
          <span className="text-lg text-[var(--dim)]"> / ${budget}.00</span>
        </p>
        <p className="font-mono text-[11px] text-[var(--muted)]">
          quedan <span style={{ color: mc }}>${Math.max(0, budget - spent).toFixed(2)}</span>
        </p>
      </div>

      <div className="relative mt-4">
        <div className="h-2 w-full border border-[var(--line-2)] bg-[var(--panel-2)]">
          <div className="h-full transition-all duration-300" style={{ width: `${Math.min(100, pct)}%`, background: mc }} />
        </div>
        <span className="absolute -top-1 h-4 w-px bg-[var(--amber)]" style={{ left: "60%" }} />
        <span className="absolute -top-1 h-4 w-px bg-[var(--red)]" style={{ left: "80%" }} />
      </div>

      <input
        type="range"
        min={0}
        max={Math.max(budget + 20, spent + 10)}
        step={0.5}
        value={spent}
        onChange={(e) => setSpent(Number(e.target.value))}
        className="mt-5"
        aria-label="Consumo simulado de la misión"
      />
      <p className="mt-1 font-mono text-[10px] text-[var(--dim)]">▸ arrastra para simular el consumo de la misión</p>

      <div className="mt-4 border border-[var(--line)] bg-[var(--panel-2)] p-3.5 font-mono text-[11.5px] leading-5" style={{ borderColor: mc }}>
        {mode === "NOMINAL" && (
          <p className="text-[var(--muted)]"><span className="text-[var(--green)]">✓</span> Router en plena potencia: critical_reasoning → Claude Opus.</p>
        )}
        {mode === "MODO AHORRO" && (
          <p className="text-[var(--muted)]"><span className="text-[var(--amber)]">⚠</span> Degradación automática: critical_reasoning → Sonnet / modelos locales.</p>
        )}
        {mode === "PAUSADO" && (
          <p className="text-[var(--muted)]"><span className="text-[var(--red)]">⨯</span> Presupuesto agotado. Workflow en espera de señal humana…</p>
        )}
      </div>

      {pct > 80 && (
        <button
          onClick={() => setBudget((b) => b + 25)}
          className="pop mt-4 w-full cursor-pointer border border-[var(--green)] bg-[rgba(62,207,142,0.1)] py-2.5 font-mono text-[11.5px] tracking-[0.18em] text-[var(--green)] transition-colors hover:bg-[rgba(62,207,142,0.2)]"
        >
          ✓ APROBAR +$25 E INYECTAR SEÑAL AL WORKFLOW
        </button>
      )}
    </Panel>
  );
}

/* ================= CAP 9 · CONTROL CENTER ================= */

const FEED = [
  { t: "Backend Agent selló API de Pagos en el Ledger", c: "var(--green)" },
  { t: "QA Agent: 24 mutantes inyectados · 24 eliminados", c: "var(--cyan)" },
  { t: "Critic Agent vetó PR #43 — falta idempotencia", c: "var(--red)" },
  { t: "Architect emitió ADR-045 · colas SQS FIFO", c: "var(--violet)" },
  { t: "DevOps: staging desplegado en 42s", c: "var(--cyan)" },
  { t: "Researcher: docs de Stripe actualizados al grafo", c: "var(--cyan)" },
  { t: "Watchdog reinició wf-9012 · checkpoint OK", c: "var(--amber)" },
  { t: "Frontend: cobertura de UI subió a 91.3%", c: "var(--green)" },
  { t: "Security: 0 secrets detectados en el commit", c: "var(--green)" },
];

function LiveFeed() {
  const reduced = useReduced();
  const [k, setK] = useState(5);
  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setK((x) => x + 1), 2400);
    return () => window.clearInterval(id);
  }, [reduced]);
  const items = Array.from({ length: 5 }, (_, i) => {
    const idx = k - 1 - i;
    const e = FEED[((idx % FEED.length) + FEED.length) % FEED.length];
    return { ...e, time: new Date(Date.now() - i * 47000).toISOString().slice(11, 19), key: idx };
  });
  return (
    <div className="space-y-1.5">
      {items.map((e, i) => (
        <div key={e.key} className={`flex items-center gap-2.5 border border-[var(--line)] bg-[var(--panel-2)] px-3 py-2 ${i === 0 ? "pop" : ""}`}>
          <span className="font-mono text-[9.5px] tabular-nums text-[var(--dim)]">{e.time}</span>
          <span style={{ color: e.c }}>◆</span>
          <span className="truncate font-mono text-[10.5px] text-[var(--muted)]">{e.t}</span>
        </div>
      ))}
    </div>
  );
}

const DAG: { id: string; x: number; y: number; s: "done" | "run" | "todo" | "block"; l: string }[] = [
  { id: "T1", x: 40, y: 40, s: "done", l: "Auth" },
  { id: "T2", x: 40, y: 120, s: "done", l: "Modelos" },
  { id: "T3", x: 140, y: 80, s: "done", l: "API Pagos" },
  { id: "T4", x: 240, y: 80, s: "run", l: "Webhook" },
  { id: "T5", x: 340, y: 40, s: "todo", l: "UI Cobros" },
  { id: "T6", x: 340, y: 120, s: "block", l: "Retries" },
  { id: "T7", x: 440, y: 80, s: "todo", l: "Deploy" },
];
const DAG_EDGES: [string, string][] = [["T1", "T3"], ["T2", "T3"], ["T3", "T4"], ["T4", "T5"], ["T4", "T6"], ["T5", "T7"], ["T6", "T7"]];
const ST_C: Record<string, string> = { done: "var(--green)", run: "var(--cyan)", todo: "var(--dim)", block: "var(--red)" };

export default function Router() {
  return (
    <>
      {/* ============ CAPÍTULO 8 ============ */}
      <section id="cap-8" className="scroll-mt-28 border-t border-[var(--line)] px-5 py-20 md:px-10 xl:px-14">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            num="08"
            kicker="Economía de tokens"
            title="El enrutador de mentes"
            lead="Usar Claude Opus para todo es quemar dinero; usar Llama-3-8B para arquitectura es estupidez. El Model Router clasifica cada tarea y la envía al modelo óptimo, con cadenas de fallback que llegan hasta el hardware local."
          />

          <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="space-y-3">
              {ROUTES.map((r, i) => (
                <Reveal key={r.cat} delay={i * 70}>
                  <div className="group border border-[var(--line)] bg-[rgba(13,21,32,0.6)] p-4 transition-all duration-300 hover:border-[var(--line-2)] hover:bg-[var(--panel)]">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="font-mono text-[13px] font-semibold" style={{ color: r.c }}>{r.cat}</span>
                      <span className="text-[12px] text-[var(--muted)]">{r.desc}</span>
                      <span className="ml-auto hidden font-mono text-[10px] text-[var(--dim)] sm:block">{r.meta}</span>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {r.chain.map((m, j) => (
                        <span key={m.m} className="flex items-center gap-2">
                          {j > 0 && <IcArrow className="h-3.5 w-3.5 text-[var(--dim)]" />}
                          <span
                            className={`border px-2.5 py-1 font-mono text-[11.5px] transition-transform duration-200 group-hover:translate-x-0.5 ${
                              j === 0 ? "border-[var(--line-2)] text-[var(--ink)]" : "border-[var(--line)] text-[var(--muted)]"
                            }`}
                          >
                            {m.m}
                            {m.tag === "local" && <span className="ml-1.5 text-[9px] text-[var(--green)]">LOCAL</span>}
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={150}>
              <BudgetGovernor />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ CAPÍTULO 9 ============ */}
      <section id="cap-9" className="scroll-mt-28 border-t border-[var(--line)] px-5 py-20 md:px-10 xl:px-14">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            num="09"
            kicker="UI · PWA · Drive Sync"
            title="La experiencia humana"
            lead="La interfaz no es un chat: es un Engineering Control Center diseñado para un monitor ultrawide y para un iPhone. Y el entregable no es solo código en GitHub — es una carpeta corporativa completa en tu Drive."
          />

          {/* mock mission control */}
          <Reveal>
            <Panel className="p-0">
              <div className="flex flex-wrap items-center gap-3 border-b border-[var(--line)] bg-[var(--panel-2)] px-5 py-3">
                <span className="led h-2 w-2 rounded-full bg-[var(--green)]" />
                <p className="font-disp text-[14px] font-bold uppercase tracking-wide text-[var(--ink)]">Mission Control · Gym SaaS</p>
                <Chip tone="cyan">wf-2026-0115</Chip>
                <span className="ml-auto font-mono text-[10px] text-[var(--dim)]">autonomía actual: 61h 24m</span>
              </div>
              <div className="grid gap-5 p-5 lg:grid-cols-[1.15fr_0.85fr]">
                <div>
                  <p className="lbl mb-3 !text-[9.5px]">Task DAG · React Flow</p>
                  <div className="border border-[var(--line)] bg-[var(--panel-2)] p-3">
                    <svg viewBox="0 0 500 160" className="w-full">
                      {DAG_EDGES.map(([a, b]) => {
                        const na = DAG.find((d) => d.id === a)!;
                        const nb = DAG.find((d) => d.id === b)!;
                        return <line key={a + b} x1={na.x} y1={na.y} x2={nb.x} y2={nb.y} stroke="var(--line-2)" strokeWidth="1.2" />;
                      })}
                      {DAG.map((d) => (
                        <g key={d.id}>
                          <rect x={d.x - 26} y={d.y - 17} width="52" height="34" fill="rgba(13,21,32,0.95)" stroke={ST_C[d.s]} strokeWidth={d.s === "run" ? 2 : 1.2} className={d.s === "run" ? "pulse-g" : ""} />
                          <text x={d.x} y={d.y - 2} textAnchor="middle" fontFamily="Chakra Petch, sans-serif" fontWeight="700" fontSize="10" fill={ST_C[d.s]}>{d.id}</text>
                          <text x={d.x} y={d.y + 11} textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill="var(--muted)">{d.l}</text>
                        </g>
                      ))}
                    </svg>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 px-1">
                      {([["done", "verificado en ledger"], ["run", "en progreso"], ["todo", "backlog"], ["block", "bloqueado"]] as const).map(([s, l]) => (
                        <span key={s} className="flex items-center gap-1.5 font-mono text-[9.5px] text-[var(--dim)]">
                          <span className="h-1.5 w-1.5" style={{ background: ST_C[s] }} /> {l}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-4">
                    {[
                      ["4.2M", "tokens", "var(--cyan)"],
                      ["$41.20", "gastado", "var(--amber)"],
                      ["91.3%", "coverage", "var(--green)"],
                      ["2.1h", "deuda técnica", "var(--violet)"],
                    ].map(([v, l, c]) => (
                      <div key={l} className="bg-[var(--panel-2)] px-3 py-2.5 text-center">
                        <p className="font-disp text-lg font-bold" style={{ color: c }}>{v}</p>
                        <p className="font-mono text-[9px] uppercase tracking-widest text-[var(--dim)]">{l}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="lbl mb-3 !text-[9.5px]">Activity feed · en vivo</p>
                  <LiveFeed />
                </div>
              </div>
            </Panel>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* matrix view */}
            <Reveal>
              <div>
                <h3 className="flex items-center gap-3 font-disp text-xl font-bold uppercase tracking-wide text-[var(--ink)]">
                  <IcPhone className="h-5 w-5 text-[var(--cyan)]" /> Vista “En Vivo” · The Matrix View
                </h3>
                <p className="mt-3 text-[13.5px] leading-6 text-[var(--muted)]">
                  Al hacer click en una tarea en progreso, la pantalla se divide en 4 paneles con intervención humana
                  directa: <Chip tone="red">PAUSAR</Chip> <Chip tone="red">FORZAR ROLLBACK</Chip>{" "}
                  <Chip tone="cyan">HABLAR CON EL AGENTE</Chip>
                </p>
                <div className="mt-4 grid grid-cols-2 gap-px border border-[var(--line)] bg-[var(--line)]">
                  {[
                    ["Pensamiento", "Chain of Thought del LLM razonando", "var(--violet)"],
                    ["AST Diff", "nodos inyectándose en el árbol, en vivo", "var(--amber)"],
                    ["Terminal", "npm test y docker build del sandbox", "var(--green)"],
                    ["Intervención", "pausar, rollback o hablar con el agente", "var(--red)"],
                  ].map(([t, d, c], i) => (
                    <div key={t} className="group bg-[var(--panel-2)] p-4 transition-colors hover:bg-[var(--panel)]">
                      <p className="font-disp text-[20px] font-bold" style={{ color: c }}>{String(i + 1).padStart(2, "0")}</p>
                      <p className="mt-1 font-disp text-[13px] font-bold uppercase tracking-wide text-[var(--ink)]">{t}</p>
                      <p className="mt-0.5 text-[11.5px] leading-4 text-[var(--muted)]">{d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* drive sync */}
            <Reveal delay={120}>
              <div>
                <h3 className="flex items-center gap-3 font-disp text-xl font-bold uppercase tracking-wide text-[var(--ink)]">
                  <IcDoc className="h-5 w-5 text-[var(--green)]" /> Drive Sync · el entregable físico
                </h3>
                <p className="mt-3 text-[13.5px] leading-6 text-[var(--muted)]">
                  Un worker sincroniza cada hora —o en cada hito— una carpeta corporativa lista para entregar a un
                  cliente final o a una auditoría: código, tests, informes PDF generados por la IA, ADRs y manuales.
                </p>
                <pre className="mt-4 overflow-x-auto border border-[var(--line)] bg-[var(--panel-2)] p-4 font-mono text-[12px] leading-6">
                  <code>
                    <p className="text-[var(--amber)]">ASEO-Autonomous-Agency/</p>
                    <p className="text-[var(--muted)]">├── 01_Codigo_Fuente/</p>
                    <p className="text-[var(--muted)]">├── 02_Tests_Y_Coverage/ <span className="text-[var(--green)]">· stryker-report.html</span></p>
                    <p className="text-[var(--muted)]">├── 03_Informes_Ejecutivos/ <span className="text-[var(--green)]">· reporte-progreso.pdf</span></p>
                    <p className="text-[var(--muted)]">├── 04_Arquitectura_Y_ADRs/ <span className="text-[var(--violet)]">· ADR-001…045.md</span></p>
                    <p className="text-[var(--muted)]">└── 05_Manuales_Y_Docs/</p>
                  </code>
                </pre>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
