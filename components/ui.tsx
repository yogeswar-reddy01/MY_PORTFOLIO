"use client";
import { AnimatePresence, MotionConfig, motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { isSample, links, sections, traces } from "@/lib/data";

export const Motion = ({ children }: { children: React.ReactNode }) => <MotionConfig reducedMotion="user">{children}</MotionConfig>;

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`card ${className}`} onPointerMove={(e) => {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
    }}>{children}</div>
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

export function Nav() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); setQ(""); }
      if (e.key === "Escape") setOpen(false);
    };
    const show = () => { setOpen(true); setQ(""); };
    const io = new IntersectionObserver((es) => es.forEach((x) => x.isIntersecting && setActive(x.target.id)), { rootMargin: "-40% 0px -55%" });
    sections.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    window.addEventListener("keydown", key);
    window.addEventListener("palette", show);
    return () => { io.disconnect(); window.removeEventListener("keydown", key); window.removeEventListener("palette", show); };
  }, []);

  const go = (url: string) => window.open(url, "_blank", "noopener");
  const commands: [string, () => void][] = [
    ...sections.map((s): [string, () => void] => [`Go to ${s}`, () => { location.hash = s; }]),
    ["Copy email", () => { navigator.clipboard.writeText(links.email).catch(() => { location.href = `mailto:${links.email}`; }); }],
    ["Open GitHub", () => go(links.github)],
    ["Open LinkedIn", () => go(links.linkedin)],
    ["Download resume", () => { const a = document.createElement("a"); a.href = links.resume; a.download = "Yogeswar_Resume.pdf"; a.click(); }],
    ["Toggle light or dark mode", toggleTheme],
  ];
  const found = commands.filter(([n]) => n.toLowerCase().includes(q.toLowerCase()));
  const run = (f: () => void) => { setOpen(false); f(); };

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center gap-5 px-5 py-3 text-sm">
          <a href="#top" className="font-semibold">Yogeswar</a>
          <div className="ml-auto hidden gap-4 capitalize md:flex">
            {sections.map((s) => <a key={s} href={`#${s}`} className={active === s ? "text-acc" : "text-mut"}>{s}</a>)}
          </div>
          <button className="btn ml-auto md:ml-0" onClick={() => { setOpen(true); setQ(""); }}>Menu <kbd className="hidden font-mono text-mut sm:inline">⌘K / Ctrl K</kbd></button>
        </nav>
        <motion.div className="h-px origin-left bg-acc" style={{ scaleX: scrollYProgress }} />
      </header>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-30 bg-black/60 px-4 pt-24" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <div role="dialog" aria-label="Command palette" className="card mx-auto max-w-md" onClick={(e) => e.stopPropagation()}>
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && found[0] && run(found[0][1])}
                placeholder="Type a command" aria-label="Type a command" className="w-full border-b border-line bg-transparent pb-3 outline-none" />
              <ul className="mt-2 max-h-72 overflow-auto">
                {found.map(([n, f]) => <li key={n}><button className="relative z-10 w-full rounded p-2 text-left text-sm capitalize hover:bg-line" onClick={() => run(f)}>{n}</button></li>)}
                {!found.length && <li className="p-2 text-sm text-mut">No matching command</li>}
              </ul>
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
  const t = traces[kind];
  return (
    <Card>
      {isSample && <p className="mb-3 font-mono text-xs text-acc">[Sample Trace — Replace with live /query JSON]</p>}
      <div className="relative z-10 flex flex-wrap gap-2">
        {(Object.keys(traces) as (keyof typeof traces)[]).map((k) => (
          <button key={k} aria-pressed={k === kind} className={`btn ${k === kind ? "!border-acc" : ""}`} onClick={() => { setKind(k); setStep(0); }}>{k}</button>
        ))}
      </div>
      <p className="my-4 font-mono text-sm">&gt; {t.q}</p>
      <ol className="relative z-10 grid gap-2 sm:grid-cols-5">
        {t.steps.map(([name], i) => (
          <li key={name}><button onClick={() => setStep(i)} aria-current={i === step} className={`w-full border-t-2 pt-2 text-left text-sm ${i <= step ? "border-acc" : "border-line text-mut"}`}>{name}</button></li>
        ))}
      </ol>
      <motion.p key={kind + step} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} aria-live="polite" className="my-4 min-h-12 font-mono text-sm text-mut">{t.steps[step][1]}</motion.p>
      <button className="btn relative z-10" onClick={() => setStep((step + 1) % t.steps.length)}>{step === t.steps.length - 1 ? "Replay" : "Next step"}</button>
    </Card>
  );
}

export const MenuHint = () => <button className="btn" onClick={() => window.dispatchEvent(new Event("palette"))}>Quick actions <kbd className="font-mono text-mut">⌘K</kbd></button>;
