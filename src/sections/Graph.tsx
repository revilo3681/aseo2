import { useEffect, useState } from "react";
import { Chip, CodeBlock, Panel, Reveal, SectionHead, Stamp, IcCheck, IcX, IcHash } from "../lib/fx";

/* ================= CAP 6 · GRAFO ================= */

type GNode = { id: string; label: string; short: string; type: string; x: number; y: number };

const NODES: GNode[] = [
  { id: "p1", label: "Project · Gym SaaS", short: "PROJ", type: "project", x: 78, y: 62 },
  { id: "s1", label: "billing-service", short: "SVC", type: "service", x: 78, y: 196 },
  { id: "f1", label: "stripe.service.ts", short: "FILE", type: "file", x: 250, y: 108 },
  { id: "c1", label: "StripeService", short: "CLS", type: "class", x: 330, y: 226 },
  { id: "m1", label: "processWebhook()", short: "MTD", type: "method", x: 508, y: 226 },
  { id: "m2", label: "validateSignature()", short: "MTD", type: "method", x: 452, y: 84 },
  { id: "m3", label: "reconcilePayments()", short: "MTD", type: "method", x: 654, y: 118 },
  { id: "t1", label: "should process payment", short: "TEST", type: "test", x: 512, y: 352 },
  { id: "t2", label: "idempotency check", short: "TEST", type: "test", x: 366, y: 372 },
  { id: "adr", label: "ADR-042 · Idempotencia", short: "ADR", type: "adr", x: 668, y: 288 },
  { id: "bug", label: "Race condition pagos", short: "BUG", type: "bug", x: 664, y: 392 },
  { id: "db", label: "PostgreSQL", short: "DB", type: "db", x: 130, y: 348 },
];

const EDGES: [string, string, string][] = [
  ["p1", "s1", "CONTAINS"],
  ["s1", "f1", "HAS_FILE"],
  ["f1", "c1", "DECLARES"],
  ["c1", "m1", "OWNS_METHOD"],
  ["m2", "m1", "CALLS"],
  ["m3", "m1", "CALLS"],
  ["t1", "m1", "TESTED_BY"],
  ["t2", "m1", "TESTED_BY"],
  ["adr", "m1", "JUSTIFIES"],
  ["bug", "m1", "AFFECTS"],
  ["s1", "db", "DEPENDS_ON"],
];

const TYPE_COLOR: Record<string, string> = {
  project: "var(--amber)",
  service: "var(--cyan)",
  file: "var(--muted)",
  class: "var(--cyan)",
  method: "var(--amber)",
  test: "var(--green)",
  adr: "var(--violet)",
  bug: "var(--red)",
  db: "var(--blue)",
};

const CYPHER = `MATCH (target:Method {name: 'processWebhook'})
OPTIONAL MATCH (target)<-[:TESTED_BY]-(t:Test)
OPTIONAL MATCH (caller:Method)-[:CALLS]->(target)
OPTIONAL MATCH (adr:ADR)-[:JUSTIFIES]->(target)
OPTIONAL MATCH (bug:Bug)-[:AFFECTS]->(target)
RETURN target,
       collect(t)      as tests,
       collect(caller) as callers,
       collect(adr)    as contexto,
       collect(bug)    as historial`;

function GraphViz({ sel, setSel }: { sel: string; setSel: (s: string) => void }) {
  const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
  return (
    <svg viewBox="0 0 760 440" className="w-full" role="img" aria-label="Grafo de conocimiento del proyecto">
      {EDGES.map(([a, b, rel]) => {
        const on = sel === a || sel === b;
        const na = byId[a];
        const nb = byId[b];
        return (
          <g key={`${a}${b}`}>
            <line
              x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
              stroke={on ? TYPE_COLOR[byId[sel === a ? b : a].type] : "var(--line-2)"}
              strokeWidth={on ? 1.8 : 1}
              className={on ? "edge-on" : ""}
              opacity={on ? 0.95 : 0.35}
            />
            {on && (
              <text
                x={(na.x + nb.x) / 2} y={(na.y + nb.y) / 2 - 5}
                textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8.5"
                fill="var(--muted)"
              >
                {rel}
              </text>
            )}
          </g>
        );
      })}
      {NODES.map((n) => {
        const on = sel === n.id;
        const c = TYPE_COLOR[n.type];
        return (
          <g key={n.id} onClick={() => setSel(n.id)} className="cursor-pointer">
            {on && <circle cx={n.x} cy={n.y} r={24} fill="none" stroke={c} strokeWidth="1" opacity="0.5" />}
            <circle
              cx={n.x} cy={n.y} r={17}
              fill={on ? "rgba(16,26,39,1)" : "rgba(13,21,32,0.92)"}
              stroke={c}
              strokeWidth={on ? 2.2 : 1.3}
              className={n.id === "m1" ? "node-hot" : ""}
            />
            <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontFamily="Chakra Petch, sans-serif" fontWeight="700" fontSize="8.5" fill={c}>
              {n.short}
            </text>
            <text x={n.x} y={n.y + 33} textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill={on ? "var(--ink)" : "var(--dim)"}>
              {n.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ================= CAP 7 · LEDGER (demo con SHA-256 real) ================= */

type Block = {
  idx: number;
  task: string;
  commit: string;
  mut: number;
  ts: string;
  prev: string;
  hash: string;
};

async function sha256(s: string): Promise<string> {
  try {
    if (crypto?.subtle) {
      const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
      return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, "0")).join("");
    }
  } catch {
    /* contexto no seguro: fallback */
  }
  let out = "";
  for (let seed = 0; seed < 8; seed++) {
    let h = (0x811c9dc5 ^ (seed * 0x9e3779b9)) >>> 0;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    out += h.toString(16).padStart(8, "0");
  }
  return out;
}

const payloadOf = (b: Omit<Block, "hash">) =>
  JSON.stringify({ task_id: b.task, commit: b.commit, mutation_score: b.mut, timestamp: b.ts, prev_hash: b.prev });

async function makeBlock(idx: number, task: string, commit: string, mut: number, prev: string, ts: string): Promise<Block> {
  const hash = await sha256(payloadOf({ idx, task, commit, mut, ts, prev }));
  return { idx, task, commit, mut, ts, prev, hash };
}

const TASK_POOL = ["Checkout idempotente", "Mailer transaccional", "Rate limiter por IP", "Paginación con cursor", "OAuth refresh tokens", "Dashboard de métricas"];

function LedgerDemo() {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [hashing, setHashing] = useState(false);
  const [audit, setAudit] = useState<{ ok: boolean; n: number } | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const g = await makeBlock(0, "GÉNESIS", "00000000", 100, "0".repeat(64), "2026-01-01T00:00:00Z");
      const b1 = await makeBlock(1, "API de Usuarios", "8f4a2b1c", 96, g.hash, "2026-01-15T14:02:11Z");
      if (alive) setBlocks([g, b1]);
    })();
    return () => {
      alive = false;
    };
  }, []);

  const addBlock = async () => {
    if (hashing || blocks.length === 0) return;
    setHashing(true);
    setAudit(null);
    await new Promise((r) => setTimeout(r, 750));
    const last = blocks[blocks.length - 1];
    const idx = last.idx + 1;
    const commit = Array.from({ length: 8 }, () => "0123456789abcdef"[Math.floor(Math.random() * 16)]).join("");
    const b = await makeBlock(idx, TASK_POOL[(idx - 2 + TASK_POOL.length) % TASK_POOL.length], commit, 87 + Math.floor(Math.random() * 11), last.hash, new Date().toISOString().slice(0, 19) + "Z");
    setBlocks((prev) => [...prev, b]);
    setHashing(false);
  };

  const auditChain = async () => {
    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      const h = await sha256(payloadOf({ idx: b.idx, task: b.task, commit: b.commit, mut: b.mut, ts: b.ts, prev: b.prev }));
      if (h !== b.hash || (i > 0 && b.prev !== blocks[i - 1].hash)) {
        setAudit({ ok: false, n: i });
        return;
      }
    }
    setAudit({ ok: true, n: blocks.length });
  };

  return (
    <Panel className="p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--panel-2)] px-5 py-3">
        <p className="lbl !text-[var(--violet)]">Evidence Ledger · demo en vivo (SHA-256 real)</p>
        <span className="font-mono text-[10px] text-[var(--dim)]">append-only · {blocks.length} bloques</span>
      </div>
      <div className="max-h-[300px] overflow-y-auto p-4">
        {blocks.length === 0 && <p className="py-6 text-center font-mono text-[12px] text-[var(--dim)]">forjando bloque génesis…</p>}
        <div className="space-y-2.5">
          {[...blocks].reverse().map((b, ri) => (
            <div key={b.hash} className={`border border-[var(--line)] bg-[var(--panel-2)] px-4 py-3 ${ri === 0 ? "pop border-[var(--line-2)]" : ""}`}>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="font-disp text-lg font-bold text-[var(--violet)]">#{b.idx}</span>
                <span className="font-mono text-[12px] text-[var(--ink)]">{b.task}</span>
                <span className="font-mono text-[10.5px] text-[var(--dim)]">commit {b.commit}</span>
                <span className="font-mono text-[10.5px] text-[var(--green)]">mut {b.mut}%</span>
                <span className="ml-auto font-mono text-[10px] text-[var(--dim)]">{b.ts}</span>
              </div>
              <div className="mt-2 flex items-center gap-2 font-mono text-[10.5px]">
                <IcHash className="h-3 w-3 text-[var(--amber)]" />
                <span className="truncate text-[var(--amber)]">{b.hash}</span>
              </div>
              <div className="mt-0.5 pl-5 font-mono text-[10px] text-[var(--dim)]">↳ prev {b.prev.slice(0, 18)}…</div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t border-[var(--line)] px-5 py-4">
        <button
          onClick={addBlock}
          disabled={hashing}
          className="cursor-pointer border border-[var(--green)] bg-[rgba(62,207,142,0.08)] px-4 py-2 font-mono text-[11px] tracking-[0.15em] text-[var(--green)] transition-all hover:bg-[rgba(62,207,142,0.18)] disabled:cursor-wait disabled:opacity-60"
        >
          {hashing ? "HASHING ▮▮▮" : "▸ EJECUTAR VERIFICACIÓN + SELLAR BLOQUE"}
        </button>
        <button
          onClick={auditChain}
          disabled={hashing || blocks.length === 0}
          className="cursor-pointer border border-[var(--line-2)] px-4 py-2 font-mono text-[11px] tracking-[0.15em] text-[var(--muted)] transition-colors hover:border-[var(--cyan)] hover:text-[var(--cyan)] disabled:opacity-50"
        >
          AUDITAR CADENA
        </button>
        {audit && (
          <span className={`pop flex items-center gap-2 font-mono text-[11px] ${audit.ok ? "text-[var(--green)]" : "text-[var(--red)]"}`}>
            {audit.ok ? <IcCheck className="h-3.5 w-3.5" /> : <IcX className="h-3.5 w-3.5" />}
            {audit.ok ? `CADENA ÍNTEGRA · ${audit.n} bloques verificados` : `RUPTURA EN BLOQUE #${audit.n}`}
          </span>
        )}
      </div>
    </Panel>
  );
}

/* ================= sección ================= */

export default function Graph() {
  const [sel, setSel] = useState("m1");
  const [mutant, setMutant] = useState(false);
  const selNode = NODES.find((n) => n.id === sel)!;
  const rels = EDGES.filter(([a, b]) => a === sel || b === sel).map(([a, b, r]) => ({
    rel: r,
    other: a === sel ? NODES.find((n) => n.id === b)! : NODES.find((n) => n.id === a)!,
    dir: a === sel ? "→" : "←",
  }));

  return (
    <>
      {/* ============ CAPÍTULO 6 ============ */}
      <section id="cap-6" className="scroll-mt-28 border-t border-[var(--line)] px-5 py-20 md:px-10 xl:px-14">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            num="06"
            kicker="Neo4j · Digital Twin"
            title="La memoria inmortal"
            lead="El RAG vectorial falla en ingeniería porque el código es estructural, no semántico. El Knowledge Graph es el gemelo digital del proyecto: cada método sabe quién lo llama, quién lo testa y por qué existe."
          />

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <Panel className="p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-2 pt-1">
                  <p className="lbl !text-[var(--cyan)]">Grafo · billing-service</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {Object.entries(TYPE_COLOR).slice(0, 6).map(([t, c]) => (
                      <span key={t} className="flex items-center gap-1.5 font-mono text-[9px] uppercase text-[var(--dim)]">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <GraphViz sel={sel} setSel={setSel} />
              </Panel>
            </Reveal>

            <Reveal delay={130}>
              <div className="flex h-full flex-col gap-5">
                <Panel className="p-5" key={sel}>
                  <div className="pop">
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[13px] text-[var(--ink)]">{selNode.label}</p>
                      <Chip tone={selNode.type === "bug" ? "red" : selNode.type === "adr" ? "violet" : selNode.type === "test" ? "green" : "cyan"}>
                        {selNode.type}
                      </Chip>
                    </div>
                    <p className="lbl mt-4 mb-2 !text-[9.5px]">Relaciones de impacto ({rels.length})</p>
                    <ul className="space-y-1.5">
                      {rels.map((r, i) => (
                        <li key={i} className="flex items-center gap-2 font-mono text-[11.5px] text-[var(--muted)]">
                          <span style={{ color: TYPE_COLOR[r.other.type] }}>{r.dir}</span>
                          <span className="text-[var(--dim)]">{r.rel}</span>
                          <span className="truncate text-[var(--ink)]">{r.other.label}</span>
                        </li>
                      ))}
                    </ul>
                    {sel === "m1" && (
                      <div className="mt-4 border-l-2 border-[var(--amber)] bg-[rgba(240,166,63,0.05)] p-3.5">
                        <p className="lbl !text-[9px] !text-[var(--amber)]">Prompt de impacto generado</p>
                        <p className="mt-1.5 text-[12px] italic leading-5 text-[var(--muted)]">
                          “Vas a modificar processWebhook. El ADR-042 exige idempotencia por un bug histórico de race
                          conditions. Mantén en verde sus 2 tests; validateSignature() y reconcilePayments() dependen de
                          tu return type.”
                        </p>
                      </div>
                    )}
                  </div>
                </Panel>
                <div className="flex-1">
                  <CodeBlock title="impact_query.cypher" lang="CYPHER" code={CYPHER} />
                </div>
              </div>
            </Reveal>
          </div>
          <p className="mt-6 font-mono text-[11.5px] text-[var(--dim)]">
            // Esto es ingeniería de precisión: el LLM recibe el POR QUÉ antes de escribir el QUÉ.
          </p>
        </div>
      </section>

      {/* ============ CAPÍTULO 7 ============ */}
      <section id="cap-7" className="scroll-mt-28 border-t border-[var(--line)] px-5 py-20 md:px-10 xl:px-14">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            num="07"
            kicker="Verification Plane"
            title="El tribunal de la verdad"
            lead="Regla de oro: ninguna tarea se marca DONE sin evidencia criptográfica independiente. Si el mismo agente escribe el código y el test, solo demostró ser consistente consigo mismo — no que el código funcione."
          />

          {/* pipeline */}
          <Reveal>
            <div className="grid gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-3 lg:grid-cols-6">
              {[
                ["Commit", "agente implementador", "var(--cyan)"],
                ["Sandbox limpio", "contenedor aislado", "var(--cyan)"],
                ["Compile + Lint", "tsc · eslint · ruff", "var(--amber)"],
                ["SAST / DAST", "semgrep · trivy", "var(--red)"],
                ["Test suite", "pytest · vitest", "var(--green)"],
                ["Mutation", "Stryker · Mutmut", "var(--violet)"],
              ].map(([t, d, c], i) => (
                <div key={t} className="group bg-[var(--panel-2)] px-4 py-4 transition-colors hover:bg-[var(--panel)]">
                  <p className="font-disp text-2xl font-bold" style={{ color: c }}>
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-1.5 font-disp text-[13px] font-bold uppercase tracking-wide text-[var(--ink)]">{t}</p>
                  <p className="mt-0.5 font-mono text-[10.5px] text-[var(--dim)]">{d}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* mutation testing interactivo */}
            <Reveal>
              <Panel className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="lbl !text-[var(--violet)]">Mutation testing · el juez final</p>
                  <button
                    onClick={() => setMutant(!mutant)}
                    className={`flex cursor-pointer items-center gap-2.5 border px-3 py-1.5 font-mono text-[11px] tracking-widest transition-all ${
                      mutant
                        ? "border-[var(--red)] bg-[rgba(226,96,90,0.1)] text-[var(--red)]"
                        : "border-[var(--line-2)] text-[var(--muted)] hover:border-[var(--violet)] hover:text-[var(--violet)]"
                    }`}
                    aria-pressed={mutant}
                  >
                    <span className={`relative h-3.5 w-7 border transition-colors ${mutant ? "border-[var(--red)]" : "border-[var(--line-2)]"}`}>
                      <span className={`absolute top-[2px] h-2 w-2 transition-all ${mutant ? "left-[16px] bg-[var(--red)]" : "left-[2px] bg-[var(--dim)]"}`} />
                    </span>
                    INYECTAR MUTANTE
                  </button>
                </div>

                <pre className="mt-4 overflow-x-auto border border-[var(--line)] bg-[var(--panel-2)] p-4 font-mono text-[12px] leading-6">
                  <code>
                    <div className="text-[var(--muted)]">{"function canCharge(amount: number) {"}</div>
                    <div className="text-[var(--dim)]">{"  // validacion minima del cargo"}</div>
                    <div className={`transition-colors ${mutant ? "bg-[rgba(226,96,90,0.14)] text-[var(--red)]" : "text-[var(--ink)]"}`}>
                      {"  if (amount "}
                      <span className={`px-1 font-bold ${mutant ? "text-[var(--red)]" : "text-[var(--green)]"}`}>{mutant ? ">=" : ">"}</span>
                      {" 0) {"}
                      {mutant && <span className="ml-3 text-[10px] tracking-widest">← MUTANTE</span>}
                    </div>
                    <div className="text-[var(--muted)]">{"    return billing.charge(amount);"}</div>
                    <div className="text-[var(--muted)]">{"  }"}</div>
                    <div className="text-[var(--muted)]">{"  throw new InvalidAmountError();"}</div>
                    <div className="text-[var(--muted)]">{"}"}</div>
                  </code>
                </pre>

                <div className={`mt-4 flex items-center justify-between gap-4 border p-4 transition-colors ${mutant ? "border-[var(--red)] bg-[rgba(226,96,90,0.06)]" : "border-[var(--green)] bg-[rgba(62,207,142,0.05)]"}`}>
                  <div className="font-mono text-[11.5px] leading-5">
                    {mutant ? (
                      <>
                        <p className="text-[var(--red)]">⨯ Los tests SIGUEN PASANDO con el mutante vivo</p>
                        <p className="mt-1 text-[var(--muted)]">tests = falsos positivos · la tarea se rechaza y vuelve al agente</p>
                      </>
                    ) : (
                      <>
                        <p className="text-[var(--green)]">✓ 7/7 tests verdes · 6/6 mutantes eliminados</p>
                        <p className="mt-1 text-[var(--muted)]">los tests detectan cada mutación → son reales y robustos</p>
                      </>
                    )}
                  </div>
                  <Stamp key={String(mutant)} ok={!mutant}>{mutant ? "Rechazada" : "Aprobada"}</Stamp>
                </div>
              </Panel>
            </Reveal>

            {/* ledger */}
            <Reveal delay={120}>
              <LedgerDemo />
            </Reveal>
          </div>

          <Reveal className="mt-8">
            <p className="max-w-3xl text-[13.5px] leading-7 text-[var(--muted)]">
              Cada tarea que sobrevive al Mutation Testing genera un bloque <strong className="text-[var(--ink)]">append-only</strong> con
              hash SHA-256 encadenado. Cuando el usuario ve “Tarea Completada”, puede hacer click y ver el hash, el
              commit en GitHub y el reporte de Stryker.{" "}
              <span className="font-mono text-[12.5px] text-[var(--green)]">Cero alucinaciones. Cero falsos completados.</span>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
