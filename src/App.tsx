import { useEffect, useState } from "react";
import Boot from "./components/Boot";
import { Background, MobileNav, ProgressBar, Sidebar, TickerBar, TopBar } from "./components/Chrome";
import { CHAPTERS, useReduced } from "./lib/fx";
import Manifesto from "./sections/Manifesto";
import Planes from "./sections/Planes";
import Agents from "./sections/Agents";
import Ast from "./sections/Ast";
import Graph from "./sections/Graph";
import Router from "./sections/Router";
import Rbac from "./sections/Rbac";
import Skills from "./sections/Skills";
import Kpis from "./sections/Kpis";

export default function App() {
  const reduced = useReduced();
  const [booting, setBooting] = useState(true);
  const [active, setActive] = useState("manifiesto");

  /* scrollspy sobre los 15 capítulos */
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" }
    );
    CHAPTERS.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <Background />
      {booting && !reduced && <Boot onDone={() => setBooting(false)} />}

      <TopBar />
      <ProgressBar />
      <TickerBar />
      <Sidebar active={active} />

      <div className="pt-20 xl:pl-60">
        <MobileNav active={active} />
        <main>
          <Manifesto />
          <Planes />
          <Agents />
          <Ast />
          <Graph />
          <Router />
          <Rbac />
          <Skills />
          <Kpis />
        </main>
      </div>
    </div>
  );
}
