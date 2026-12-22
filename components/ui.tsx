"use client";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { isSample, links, person, projects, sections, traces } from "@/lib/data";

export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const match = value.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  const target = match ? Number(match[2]) : 0;
  const count = useMotionValue(target);
  const output = useTransform(count, (current) => `${match?.[1] ?? ""}${Math.round(current)}${match?.[3] ?? ""}`);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      count.set(target);
      return;
    }
    count.set(0);
    const controls = animate(count, target, { duration: 1.1, ease: "easeOut" });
    return () => controls.stop();
  }, [count, inView, reduceMotion, target]);

  return <motion.span ref={ref} className="inline-block whitespace-nowrap" style={{ width: `${value.length}ch` }}>{output}</motion.span>;
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      whileTap={reduceMotion ? undefined : { scale: 0.995 }}
      className={`card ${className}`}
      onPointerMove={(e) => {
      if (reduceMotion || e.pointerType === "touch" || !window.matchMedia("(pointer: fine) and (hover: hover)").matches) return;
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
    }}>{children}</motion.div>
  );
}

export function CopyEmail() {
  const [msg, setMsg] = useState("Copy email");
  return (
    <button className="btn" aria-live="polite" onClick={() =>
      navigator.clipboard.writeText(links.email).then(() => setMsg("Email copied"), () => setMsg(links.email))}>{msg}</button>
  );
}

const toggleTheme = () => {
  const light = document.documentElement.classList.toggle("light");
  try { localStorage.theme = light ? "light" : "dark"; } catch {}
};

type CommandGroup = "Navigate" | "Links" | "Actions";
type Command = { name: string; group: CommandGroup; run: () => void };

function fuzzyScore(query: string, value: string) {
  const needle = query.trim().toLowerCase();
  const haystack = value.toLowerCase();
  if (!needle) return 0;
  const directMatch = haystack.indexOf(needle);
  if (directMatch >= 0) return directMatch + haystack.length * 0.01;
  let cursor = 0;
  let gaps = 0;
  for (const character of needle) {
    const found = haystack.indexOf(character, cursor);
    if (found < 0) return null;
    gaps += found - cursor;
    cursor = found + 1;
  }
  return 100 + gaps + haystack.length * 0.01;
}

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState("");
  const [activeCommand, setActiveCommand] = useState(0);
  const [shortcut, setShortcut] = useState("Ctrl K");
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    setShortcut(/Mac|iPhone|iPad/i.test(navigator.platform) ? "⌘K" : "Ctrl K");
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); setQ(""); setActiveCommand(0); }
      if (e.key === "Escape") setOpen(false);
    };
    const show = () => { setOpen(true); setQ(""); setActiveCommand(0); };
    const io = new IntersectionObserver((es) => es.forEach((x) => x.isIntersecting && setActive(x.target.id)), { rootMargin: "-40% 0px -55%" });
    sections.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    window.addEventListener("keydown", key);
    window.addEventListener("palette", show);
    return () => { io.disconnect(); window.removeEventListener("keydown", key); window.removeEventListener("palette", show); };
  }, []);

  const go = (url: string) => window.open(url, "_blank", "noopener,noreferrer");
  const commands = useMemo<Command[]>(() => [
    ...sections.map((section): Command => ({
      name: `Go to ${section}`,
      group: "Navigate",
      run: () => { location.href = pathname === "/" ? `#${section}` : `/#${section}`; },
    })),
    ...projects.map((project): Command => ({
      name: `Project: ${project.name}`,
      group: "Navigate",
      run: () => { location.href = `/projects/${project.repo}`; },
    })),
    { name: "Open GitHub", group: "Links", run: () => go(links.github) },
    { name: "Open LinkedIn", group: "Links", run: () => go(links.linkedin) },
    { name: "Open LeetCode", group: "Links", run: () => go(links.leetcode) },
    { name: "Download resume", group: "Links", run: () => { const a = document.createElement("a"); a.href = links.resume; a.download = "Yogeswar_Resume.pdf"; a.click(); } },
    { name: "Copy email", group: "Actions", run: () => { navigator.clipboard.writeText(links.email).catch(() => { location.href = `mailto:${links.email}`; }); } },
    { name: "Toggle light or dark mode", group: "Actions", run: toggleTheme },
  ], [pathname]);
  const found = useMemo(() => commands
    .map((command, index) => ({ ...command, index, score: fuzzyScore(q, command.name) }))
    .filter((command): command is typeof command & { score: number } => command.score !== null)
    .sort((a, b) => a.score - b.score), [commands, q]);
  const grouped = (["Navigate", "Links", "Actions"] as const)
    .map((group) => ({ group, commands: found.filter((command) => command.group === group) }))
    .filter((group) => group.commands.length > 0);
  const run = (command: Command) => { setOpen(false); command.run(); };
  const trapPaletteFocus = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const focusable = event.currentTarget.querySelectorAll<HTMLElement>("input:not([disabled]), button:not([disabled])");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  useEffect(() => {
    if (open && found.length) document.getElementById(`command-${found[activeCommand]?.index}`)?.scrollIntoView({ block: "nearest" });
  }, [activeCommand, found, open]);

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center gap-5 px-5 py-3 text-sm">
          <a href={pathname === "/" ? "#top" : "/#top"} className="font-semibold">Yogeswar</a>
          <div className="ml-auto hidden gap-5 capitalize md:flex">
            {sections.map((s) => <a key={s} href={pathname === "/" ? `#${s}` : `/#${s}`} aria-current={active === s ? "location" : undefined} className={`nav-link ${active === s ? "text-fg" : "text-mut"}`}>
              {s}
              {active === s && (reduceMotion
                ? <span className="nav-active-line" />
                : <motion.span layoutId="nav-active-line" className="nav-active-line" transition={{ type: "spring", stiffness: 360, damping: 32 }} />)}
            </a>)}
          </div>
          <button className="search-trigger btn ml-auto md:ml-0" aria-label={`Search pages and actions (${shortcut})`} aria-haspopup="dialog" aria-expanded={open} onClick={() => { setOpen(true); setQ(""); setActiveCommand(0); }}>
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4"><circle cx="8.5" cy="8.5" r="5.25" stroke="currentColor" strokeWidth="1.5" /><path d="m12.5 12.5 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-mut sm:inline">{shortcut}</kbd>
          </button>
        </nav>
        <motion.div className="h-px origin-left bg-acc" style={{ scaleX: reduceMotion ? scrollYProgress : smoothProgress }} />
      </header>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-30 bg-black/60 px-4 pt-24" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduceMotion ? undefined : { opacity: 0 }} onClick={() => setOpen(false)}>
            <div role="dialog" aria-modal="true" aria-label="Command palette" className="card mx-auto max-w-md" onClick={(e) => e.stopPropagation()} onKeyDown={trapPaletteFocus}>
              <div className="flex items-center gap-3 border-b border-line">
                <input autoFocus value={q} onChange={(e) => { setQ(e.target.value); setActiveCommand(0); }}
                  onKeyDown={(event) => {
                    if (event.key === "ArrowDown" && found.length) { event.preventDefault(); setActiveCommand((index) => (index + 1) % found.length); }
                    if (event.key === "ArrowUp" && found.length) { event.preventDefault(); setActiveCommand((index) => (index - 1 + found.length) % found.length); }
                    if (event.key === "Enter" && found[activeCommand]) { event.preventDefault(); run(found[activeCommand]); }
                  }}
                  placeholder="Search pages and actions" aria-label="Search pages and actions" aria-controls="command-results"
                  aria-activedescendant={found[activeCommand] ? `command-${found[activeCommand].index}` : undefined}
                  className="min-w-0 flex-1 bg-transparent py-2 outline-none" />
                <button type="button" className="text-xs text-mut hover:text-fg" onClick={() => setOpen(false)}>Close</button>
              </div>
              <div id="command-results" role="listbox" aria-label="Commands" className="mt-2 max-h-80 overflow-auto">
                {grouped.map(({ group, commands: groupedCommands }) => (
                  <section key={group} role="group" aria-label={group}>
                    <h2 className="px-2 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-mut">{group}</h2>
                    <ul>
                      {groupedCommands.map((command) => <li key={command.index}>
                        <button id={`command-${command.index}`} type="button" role="option" aria-selected={found[activeCommand]?.index === command.index}
                          className={`relative z-10 w-full rounded p-2 text-left text-sm ${found[activeCommand]?.index === command.index ? "bg-line text-fg" : "text-mut hover:bg-line hover:text-fg"}`}
                          onMouseEnter={() => setActiveCommand(found.findIndex((item) => item.index === command.index))}
                          onClick={() => run(command)}>{command.name}</button>
                      </li>)}
                    </ul>
                  </section>
                ))}
                {!found.length && <p className="p-2 text-sm text-mut">No matching command</p>}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Trace() {
  const [kind, setKind] = useState<keyof typeof traces>("Answerable");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");
  const reduceMotion = useReducedMotion();
  const traceRef = useRef<HTMLDivElement>(null);
  const inView = useInView(traceRef, { amount: 0.3 });
  const t = traces[kind];
  useEffect(() => {
    const selectStep = (event: Event) => {
      const selectedStep = (event as CustomEvent<number>).detail;
      setKind("Answerable");
      setStep(Math.min(selectedStep, traces.Answerable.steps.length - 1));
      setPlaying(false);
    };
    window.addEventListener("trace-step", selectStep);
    return () => window.removeEventListener("trace-step", selectStep);
  }, []);
  useEffect(() => {
    if (reduceMotion || !playing || !inView) return;
    const timer = window.setInterval(() => {
      setStep((current) => (current + 1) % t.steps.length);
    }, 1400);
    return () => window.clearInterval(timer);
  }, [inView, playing, reduceMotion, t.steps.length]);

  const copyTrace = () => {
    const raw = JSON.stringify({ question: t.q, steps: t.steps.map(([name, detail]) => ({ name, detail })) }, null, 2);
    if (!navigator.clipboard) {
      setCopyMessage("Clipboard access is unavailable in this browser");
      return;
    }
    navigator.clipboard.writeText(raw).then(
      () => setCopyMessage("Trace JSON copied"),
      () => setCopyMessage("Copy failed; clipboard access is unavailable"),
    );
  };

  return (
    <div ref={traceRef}><Card>
      {isSample && <p className="mb-3 font-mono text-xs text-acc">[Sample Trace — Replace with live /query JSON]</p>}
      <div className="relative z-10 flex flex-wrap gap-2">
        {(Object.keys(traces) as (keyof typeof traces)[]).map((k) => (
          <button key={k} aria-pressed={k === kind} className={`btn ${k === kind ? "!border-acc" : ""}`} onClick={() => { setKind(k); setStep(0); setPlaying(false); }}>{k}</button>
        ))}
      </div>
      <p className="my-4 font-mono text-sm">&gt; {t.q}</p>
      <ol className="relative z-10 grid gap-2 sm:grid-cols-5">
        {t.steps.map(([name], i) => (
          <li key={name}><button onClick={() => setStep(i)} aria-current={i === step} className={`w-full border-t-2 pt-2 text-left text-sm ${i <= step ? "border-acc" : "border-line text-mut"}`}>{name}</button></li>
        ))}
      </ol>
      <motion.p key={kind + step} initial={reduceMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.2 }} aria-live="polite" className="my-4 min-h-12 font-mono text-sm text-mut">{t.steps[step][1]}</motion.p>
      <div className="my-5 border-t border-line pt-4">
        <p className="mb-3 text-xs text-mut">Latency per step <span className="font-mono">(not recorded in this sample)</span></p>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5" aria-label="Latency by trace step; duration data is unavailable">
          {t.steps.map(([name]) => <li key={name}>
            <p className="mb-1 truncate font-mono text-[10px] text-mut">{name}</p>
            <div className="h-1 overflow-hidden rounded bg-line" role="img" aria-label={`${name}: latency not recorded`} />
          </li>)}
        </ol>
      </div>
      <div className="relative z-10 flex flex-wrap items-center gap-2">
        <button className="btn" aria-pressed={playing} disabled={reduceMotion === true} onClick={() => setPlaying((current) => !current)}>{reduceMotion ? "Playback off (reduced motion)" : playing ? "Pause playback" : "Play trace"}</button>
        <button className="btn" onClick={() => { setPlaying(false); setStep((current) => (current + 1) % t.steps.length); }}>Next step</button>
        <button className="btn" onClick={copyTrace}>Copy raw JSON</button>
        <span className="text-xs text-mut" aria-live="polite">{copyMessage}</span>
      </div>
    </Card></div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-mut">
        <p>© {person.name} · {person.jobTitle}</p>
        <div className="flex gap-4">
          <a className="hover:text-fg" href={`mailto:${links.email}`}>Email</a>
          <a className="hover:text-fg" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="hover:text-fg" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
