import { useEffect, useState } from "react";
import { Chip, Panel, Reveal, SectionHead } from "../lib/fx";

type Plano = {
  n: number;
  name: string;
  alias: string;
  bus: string;
  desc: string;
  comps: string[];
};

const PLANOS: Plano[] = [
  {
    n: 1,
    name: "USER INTERFACE",
    alias: "La cabina",
    bus: "WebSocket · gRPC · REST",
    desc: "El Engineering Control Center donde el humano supervisa, aprueba e interviene. No es un chat: es control de misiones, consola de observabilidad y gateway de aprobaciones, del ultrawide al iPhone.",
    comps: ["Engineering Control Center", "Mission Dashboard", "Graph Visualizer", "Approval Gateway", "Observability Console", "Mobile PWA", "Drive Sync"],
  },
  {
    n: 2,
    name: "CONTROL PLANE",
    alias: "El cerebro",
    bus: "Señales & timers · Temporal",
    desc: "El Engineering CEO descompone la misión en un Task DAG, asigna presupuestos de tokens y orquesta workflows durables que sobreviven a cualquier caída de servidor.",
    comps: ["Engineering CEO", "Mission Planner · Task DAG", "Budget Governor", "Temporal Durable Execution"],
  },
  {
    n: 3,
    name: "EXECUTION PLANE",
    alias: "Los músculos",
    bus: "Event Bus · NATS",
    desc: "Un runtime de actores con 11 agentes especializados y una capa de herramientas que manipula la realidad: AST Editor, terminal, Git, Docker, browser y APIs de nube.",
    comps: ["Architect", "Backend", "Frontend", "DevOps", "QA", "Security", "Researcher", "Critic", "Database", "Cloud", "SRE", "AST Editor", "Terminal", "Git", "Docker", "Browser", "Cloud API"],
  },
  {
    n: 4,
    name: "KNOWLEDGE PLANE",
    alias: "La memoria",
    bus: "Retrieval · Context Compiler",
    desc: "La memoria inmortal: ledger relacional, grafo de código en Neo4j, vectores semánticos y un Context Compiler que inyecta en el prompt solo lo que la tarea necesita.",
    comps: ["PostgreSQL · Tasks & Ledger", "Neo4j · Code Graph", "Qdrant / pgVector · RAG", "Tree-sitter Parser", "PageRank RepoMap"],
  },
  {
    n: 5,
    name: "VERIFICATION PLANE",
    alias: "El tribunal",
    bus: "Evidence hashes · SHA-256",
    desc: "Un tribunal independiente que no confía en ningún agente: compila, lintea, escanea, testa, muta el código y sella evidencia criptográfica inmutable.",
    comps: ["Compile", "Lint", "TypeCheck", "SAST / DAST", "Unit · Int · E2E", "Mutation Testing", "Chaos Engineering", "Evidence Ledger"],
  },
];

export default function Planes() {
  const [act, setAct] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setAct((a) => (a % 5) + 1), 4200);
    return () => window.clearInterval(id);
  }, [paused]);

  const p = PLANOS.find((x) => x.n === act)!;

  return (
    <section id="cap-1" className="scroll-mt-28 border-t border-[var(--line)] px-5 py-20 md:px-10 xl:px-14">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          num="01"
          kicker="Los 5 planos"
          title="Arquitectura macro"
          lead="Cinco planos desacoplados comunicados por un Event Bus de alta velocidad (NATS/Kafka). Si cambia el modelo de IA o la nube, el sistema no colapsa: cada plano evoluciona por separado."
        />

        <div
          className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* pila de planos */}
          <Reveal>
            <div>
              {PLANOS.map((pl, i) => (
                <div key={pl.n}>
                  <button
                    onClick={() => {
                      setAct(pl.n);
                      setPaused(true);
                    }}
                    className={`group flex w-full cursor-pointer items-center gap-4 border px-4 py-3.5 text-left transition-all duration-300 ${
                      act === pl.n
                        ? "border-[var(--amber)] bg-[rgba(240,166,63,0.08)]"
                        : "border-[var(--line)] bg-[rgba(13,21,32,0.6)] hover:border-[var(--line-2)] hover:bg-[var(--panel)]"
                    }`}
                  >
                    <span
                      className={`font-disp text-2xl font-bold ${act === pl.n ? "text-[var(--amber)]" : "text-[var(--dim)]"}`}
                    >
                      P{pl.n}
                    </span>
                    <span className="min-w-0">
                      <span className={`block truncate font-disp text-[14px] font-semibold tracking-wide ${act === pl.n ? "text-[var(--ink)]" : "text-[var(--muted)]"}`}>
                        {pl.name}
                      </span>
                      <span className="block font-mono text-[10.5px] text-[var(--dim)]">{pl.alias}</span>
                    </span>
                    <span
                      className={`ml-auto h-2 w-2 shrink-0 rounded-full transition-colors ${act === pl.n ? "led bg-[var(--green)]" : "bg-[var(--line-2)]"}`}
                    />
                  </button>
                  {i < PLANOS.length - 1 && (
                    <div className="relative mx-auto h-6 w-px bg-[var(--line-2)]">
                      <span
                        className="flow-dot absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[var(--cyan)]"
                        style={{ ["--flow" as string]: "22px", animationDelay: `${i * 0.5}s` }}
                      />
                    </div>
                  )}
                </div>
              ))}
              <p className="mt-5 font-mono text-[11px] leading-5 text-[var(--dim)]">
                // Los paquetes de contexto fluyen del plano 1 al 5 y de vuelta: cada decisión baja como orden y sube
                como evidencia.
              </p>
            </div>
          </Reveal>

          {/* detalle */}
          <Reveal delay={120}>
            <Panel className="p-6 md:p-8" key={p.n}>
              <div key={p.n} className="pop">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="lbl !text-[var(--amber)]">Plano {p.n} · {p.alias}</p>
                    <h3 className="mt-2 font-disp text-3xl font-bold uppercase tracking-tight text-[var(--ink)]">
                      {p.name}
                    </h3>
                  </div>
                  <span className="mt-1 hidden font-disp text-6xl font-bold leading-none text-[var(--line-2)] sm:block">
                    {p.n}
                  </span>
                </div>
                <div className="mt-3">
                  <Chip tone="cyan">{p.bus}</Chip>
                </div>
                <p className="mt-5 text-[14.5px] leading-7 text-[var(--muted)]">{p.desc}</p>
                <p className="lbl mt-7 mb-3">Componentes</p>
                <div className="flex flex-wrap gap-2">
                  {p.comps.map((c, i) => (
                    <span
                      key={c}
                      className="pop border border-[var(--line-2)] bg-[var(--panel-2)] px-2.5 py-1 font-mono text-[11.5px] text-[var(--ink)] transition-colors hover:border-[var(--amber)] hover:text-[var(--amber)]"
                      style={{ animationDelay: `${i * 40}ms` }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </Panel>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
