"use client";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "./Icon";
import { usePathname } from "next/navigation";
import { isSample, links, person, projects, sections, traces } from "@/lib/data";

export function CopyEmail() {
  const [msg, setMsg] = useState("Copy email");
  return (
    <button className="btn" aria-live="polite" onClick={() =>
      navigator.clipboard ? navigator.clipboard.writeText(links.email).then(() => setMsg("Email copied"), () => setMsg(links.email)) : setMsg(links.email)}>{msg}</button>
  );
}

const toggleTheme = () => {
  const light = document.documentElement.classList.toggle("dark");
  try { localStorage.theme = light ? "dark" : "light"; } catch {}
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
  const [menu,setMenu] = useState(false);
  const [active, setActive] = useState(pathname === "/" ? "home" : "projects");
  const [activeCommand, setActiveCommand] = useState(0);
  const [shortcut, setShortcut] = useState("Ctrl K");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setShortcut(/Mac|iPhone|iPad/i.test(navigator.platform) ? "⌘K" : "Ctrl K");
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); setQ(""); setActiveCommand(0); }
      if (e.key === "Escape") {
        setOpen(false);
        if (document.querySelector(".expanded")) document.querySelector<HTMLButtonElement>(".menu")?.focus();
        setMenu(false);
      }
    };
    const show = () => { setOpen(true); setQ(""); setActiveCommand(0); };
    const track = () => {
      if (pathname !== "/") return;
      const visible = sections.filter(id => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 135);
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(bottom ? "contact" : visible.at(-1) ?? "home");
    };
    track();
    window.addEventListener("scroll", track, {passive:true});
    window.addEventListener("keydown", key);
    window.addEventListener("palette", show);
    return () => { window.removeEventListener("scroll",track); window.removeEventListener("keydown", key); window.removeEventListener("palette", show); };
  }, [pathname]);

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
    { name: "Copy email", group: "Actions", run: () => { navigator.clipboard?.writeText(links.email).catch(() => { location.href = `mailto:${links.email}`; }); } },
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
        <nav className="wrap bar" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)) setMenu(false)}}>
          <a aria-label="YK. Yogeswar Kambagiri home" href="/#home" className="brand" onClick={()=>setMenu(false)}>YK<span>.</span></a>
          <a className="btn primary resume" href={links.resume} download="Yogeswar_Reddy_Kambagiri.pdf">Resume <Icon name="download" size={17}/></a>
          <button className="menu" aria-label="Toggle navigation" aria-expanded={menu} aria-controls="navigation" onClick={()=>setMenu(!menu)}><Icon name={menu?"close":"menu"}/></button>
          <div className={menu ? "navigation expanded" : "navigation"} id="navigation">
            {sections.map(s=><a key={s} href={pathname === "/" ? "#"+s : "/#"+s} aria-current={active===s ? "location" : undefined} onClick={()=>setMenu(false)}>{s}</a>)}
          </div>
        </nav>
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
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const reduceMotion = mounted && prefersReducedMotion;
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
    <div ref={traceRef} className="card">
      {isSample && <p className="mb-3 font-mono text-xs text-acc">Example query walkthrough</p>}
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
      <motion.p key={kind + step} initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.2 }} aria-live="polite" className="my-4 min-h-12 font-mono text-sm text-mut">{t.steps[step][1]}</motion.p>
      <div className="relative z-10 flex flex-wrap items-center gap-2">
        <button className="btn" aria-pressed={playing} disabled={reduceMotion === true} onClick={() => setPlaying((current) => !current)}>{reduceMotion ? "Playback off (reduced motion)" : playing ? "Pause playback" : "Play trace"}</button>
        <button className="btn" onClick={() => { setPlaying(false); setStep((current) => (current + 1) % t.steps.length); }}>Next step</button>
        <button className="btn" onClick={copyTrace}>Copy raw JSON</button>
        <span className="text-xs text-mut" aria-live="polite">{copyMessage}</span>
      </div>
    </div>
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
