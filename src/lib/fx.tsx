import { useEffect, useRef, useState, type ReactNode, type SVGProps } from "react";

/* =============== capítulo / navegación =============== */
export type Chapter = { id: string; num: string; title: string };
export const CHAPTERS: Chapter[] = [
  { id: "manifiesto", num: "00", title: "Manifiesto" },
  { id: "cap-1", num: "01", title: "Arquitectura macro" },
  { id: "cap-2", num: "02", title: "Engineering CEO" },
  { id: "cap-3", num: "03", title: "Ejecución duradera" },
  { id: "cap-4", num: "04", title: "AST & Tree-sitter" },
  { id: "cap-5", num: "05", title: "Sandboxing eBPF" },
  { id: "cap-6", num: "06", title: "Memoria inmortal" },
  { id: "cap-7", num: "07", title: "Tribunal de la verdad" },
  { id: "cap-8", num: "08", title: "Enrutador de mentes" },
  { id: "cap-9", num: "09", title: "Experiencia humana" },
  { id: "cap-10", num: "10", title: "RBAC & Approval" },
  { id: "cap-11", num: "11", title: "Roadmap 24 sem." },
  { id: "cap-12", num: "12", title: "Skill system" },
  { id: "cap-13", num: "13", title: "KPIs" },
  { id: "epilogo", num: "∞", title: "Epílogo" },
];

/* =============== hooks =============== */
export function useReduced(): boolean {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches);
    const f = (e: MediaQueryListEvent) => setR(e.matches);
    m.addEventListener?.("change", f);
    return () => m.removeEventListener?.("change", f);
  }, []);
  return r;
}

/* =============== Reveal (scroll) =============== */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (setOn(true), io.disconnect())),
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`rv ${on ? "on" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

/* =============== CountUp =============== */
export function CountUp({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  dur = 1500,
  className = "",
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  dur?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(to);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / dur);
          setV(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, dur]);
  return (
    <span ref={ref} className={className}>
      {prefix}
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* =============== cabecera de capítulo =============== */
export function SectionHead({
  num,
  kicker,
  title,
  lead,
}: {
  num: string;
  kicker: string;
  title: string;
  lead?: string;
}) {
  return (
    <Reveal className="relative mb-12 md:mb-16">
      <span
        aria-hidden
        className="pointer-events-none absolute -top-8 right-0 hidden select-none font-disp text-[130px] font-bold leading-none text-[var(--line)] opacity-50 md:block lg:text-[190px]"
      >
        {num}
      </span>
      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] tracking-[0.28em] text-[var(--amber)]">[ CAP.{num} ]</span>
        <span className="h-px flex-1 bg-[var(--line)]" />
        <span className="lbl hidden sm:block">{kicker}</span>
      </div>
      <h2 className="ml mt-4 font-disp text-4xl font-bold uppercase leading-[1.02] tracking-tight text-[var(--ink)] md:text-6xl">
        <span>{title}</span>
      </h2>
      {lead && <p className="mt-5 max-w-2xl text-[15px] leading-7 text-[var(--muted)]">{lead}</p>}
    </Reveal>
  );
}

/* =============== panel con esquinas blueprint =============== */
export function Panel({
  children,
  className = "",
  ticks = true,
}: {
  children: ReactNode;
  className?: string;
  ticks?: boolean;
}) {
  return (
    <div className={`panel ${className}`}>
      {ticks && (
        <>
          <span className="tick tl" />
          <span className="tick tr" />
          <span className="tick bl" />
          <span className="tick br" />
        </>
      )}
      {children}
    </div>
  );
}

/* =============== chip =============== */
const TONES: Record<string, string> = {
  amber: "text-[var(--amber)] border-[rgba(240,166,63,0.4)] bg-[rgba(240,166,63,0.07)]",
  green: "text-[var(--green)] border-[rgba(62,207,142,0.4)] bg-[rgba(62,207,142,0.07)]",
  cyan: "text-[var(--cyan)] border-[rgba(86,184,217,0.4)] bg-[rgba(86,184,217,0.07)]",
  red: "text-[var(--red)] border-[rgba(226,96,90,0.4)] bg-[rgba(226,96,90,0.07)]",
  violet: "text-[var(--violet)] border-[rgba(164,143,251,0.4)] bg-[rgba(164,143,251,0.07)]",
  dim: "text-[var(--muted)] border-[var(--line-2)] bg-[rgba(44,65,89,0.12)]",
};
export function Chip({ children, tone = "dim" }: { children: ReactNode; tone?: keyof typeof TONES }) {
  return (
    <span className={`inline-flex items-center whitespace-nowrap border px-2 py-[3px] font-mono text-[11px] leading-4 ${TONES[tone]}`}>
      {children}
    </span>
  );
}

/* =============== mini-resaltador de código =============== */
const KW = new Set(
  (
    "def class async await return if elif else for in import from as with not None True False self lambda raise while try except pass break continue and or is yield del assert MATCH CREATE OPTIONAL RETURN WHERE SET MERGE ON " +
    "primary fallback timeout max_tokens local_fallback model_router critical_reasoning code_generation routine_coding lightweight research " +
    "const let export function new type interface extends implements public private readonly"
  ).split(" ")
);

function tokenize(line: string): ReactNode[] {
  const re =
    /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(#[^\n]*|\/\/[^\n]*)|(@[\w.]+)|(\d+(?:\.\d+)?s?)|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|([^\sA-Za-z0-9_]+)/g;
  const out: ReactNode[] = [];
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(line))) {
    const [, str, com, dec, num, word] = m;
    if (str) out.push(<span key={k++} className="tk-str">{str}</span>);
    else if (com) out.push(<span key={k++} className="tk-com">{com}</span>);
    else if (dec) out.push(<span key={k++} className="tk-dec">{dec}</span>);
    else if (num) out.push(<span key={k++} className="tk-num">{num}</span>);
    else if (word)
      out.push(
        KW.has(word) ? (
          <span key={k++} className="tk-kw">{word}</span>
        ) : (
          <span key={k++}>{word}</span>
        )
      );
    else out.push(<span key={k++}>{m[0]}</span>);
  }
  return out;
}

export function CodeBlock({ title, lang, code }: { title: string; lang: string; code: string }) {
  const lines = code.split("\n");
  return (
    <div className="panel overflow-hidden">
      <div className="flex items-center gap-2 border-b border-[var(--line)] bg-[var(--panel-2)] px-4 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--red)]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--amber)]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--green)]/70" />
        <span className="ml-2 truncate font-mono text-[11px] text-[var(--muted)]">{title}</span>
        <span className="ml-auto shrink-0 font-mono text-[10px] tracking-[0.2em] text-[var(--amber)]">{lang}</span>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[12.5px] leading-[1.65]">
        {lines.map((l, i) => (
          <div key={i} className="grid grid-cols-[2.4rem_1fr]">
            <span className="select-none text-[var(--dim)]">{i + 1}</span>
            <code>{tokenize(l)}</code>
          </div>
        ))}
      </pre>
    </div>
  );
}

/* =============== sello (stamp) =============== */
export function Stamp({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <span
      className={`stamp inline-block border-[3px] px-4 py-1.5 font-disp text-xl font-bold uppercase tracking-[0.18em] ${
        ok
          ? "border-[var(--green)] text-[var(--green)] [text-shadow:0_0_18px_rgba(62,207,142,0.35)]"
          : "border-[var(--red)] text-[var(--red)] [text-shadow:0_0_18px_rgba(226,96,90,0.35)]"
      }`}
      style={{ transform: "rotate(-7deg)" }}
    >
      {children}
    </span>
  );
}

/* =============== iconos SVG propios =============== */
function S({ children, className = "h-4 w-4", ...p }: SVGProps<SVGSVGElement> & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      {...p}
    >
      {children}
    </svg>
  );
}
export const IcCheck = (p?: SVGProps<SVGSVGElement>) => (
  <S {...p}><path d="M4 12.5 9.5 18 20 6.5" /></S>
);
export const IcX = (p?: SVGProps<SVGSVGElement>) => (
  <S {...p}><path d="M6 6l12 12M18 6 6 18" /></S>
);
export const IcLock = (p?: SVGProps<SVGSVGElement>) => (
  <S {...p}><rect x="5" y="11" width="14" height="9" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></S>
);
export const IcArrow = (p?: SVGProps<SVGSVGElement>) => (
  <S {...p}><path d="M4 12h15M13 6l6 6-6 6" /></S>
);
export const IcFlag = (p?: SVGProps<SVGSVGElement>) => (
  <S {...p}><path d="M5 21V4h13l-2.5 4L18 12H5" /></S>
);
export const IcShield = (p?: SVGProps<SVGSVGElement>) => (
  <S {...p}><path d="M12 3 5 6v6c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6z" /><path d="m9 12 2 2 4-4" /></S>
);
export const IcBolt = (p?: SVGProps<SVGSVGElement>) => (
  <S {...p}><path d="M13 2 4 14h6l-1 8 9-12h-6z" /></S>
);
export const IcTerminal = (p?: SVGProps<SVGSVGElement>) => (
  <S {...p}><path d="m5 7 5 5-5 5M12 17h7" /></S>
);
export const IcGraph = (p?: SVGProps<SVGSVGElement>) => (
  <S {...p}><circle cx="5" cy="6" r="2.4" /><circle cx="19" cy="6" r="2.4" /><circle cx="12" cy="18" r="2.4" /><path d="M7 7.5 10.5 16M17 7.5 13.5 16M7.4 6h9.2" /></S>
);
export const IcLayers = (p?: SVGProps<SVGSVGElement>) => (
  <S {...p}><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 13 9 5 9-5" /><path d="m3 17.5 9 5 9-5" /></S>
);
export const IcCpu = (p?: SVGProps<SVGSVGElement>) => (
  <S {...p}><rect x="6" y="6" width="12" height="12" /><rect x="10" y="10" width="4" height="4" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></S>
);
export const IcDoc = (p?: SVGProps<SVGSVGElement>) => (
  <S {...p}><path d="M6 2h8l4 4v16H6z" /><path d="M14 2v4h4M9 12h6M9 16h6" /></S>
);
export const IcPhone = (p?: SVGProps<SVGSVGElement>) => (
  <S {...p}><rect x="7" y="2" width="10" height="20" /><path d="M11 18.5h2" /></S>
);
export const IcDb = (p?: SVGProps<SVGSVGElement>) => (
  <S {...p}><ellipse cx="12" cy="5.5" rx="7" ry="2.8" /><path d="M5 5.5v13c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-13M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" /></S>
);
export const IcHash = (p?: SVGProps<SVGSVGElement>) => (
  <S {...p}><path d="M9 3 7 21M17 3l-2 18M4 8h17M3 16h17" /></S>
);
export const IcEye = (p?: SVGProps<SVGSVGElement>) => (
  <S {...p}><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z" /><circle cx="12" cy="12" r="2.6" /></S>
);

/* =============== logotipo =============== */
export function Logo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M16 3 28 9.5v13L16 29 4 22.5v-13z" fill="none" stroke="var(--amber)" strokeWidth="2" />
      <circle cx="16" cy="16" r="3.2" fill="var(--green)" />
      <path d="M16 6.5v6M16 19.5v6M7 11l6 3.4M25 11l-6 3.4" stroke="var(--line-2)" strokeWidth="1.4" />
    </svg>
  );
}
