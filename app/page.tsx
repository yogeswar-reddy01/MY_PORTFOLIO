import Image from "next/image";
import { Card, CopyEmail, MenuHint, Motion, Nav, Trace } from "@/components/ui";
import { jobs, links, projects, skills } from "@/lib/data";

const H = ({ children }: { children: string }) => <h2 className="mb-6 text-2xl font-semibold tracking-tight">{children}</h2>;
const Big = ({ n, t }: { n: string; t: string }) => <><p className="font-mono text-3xl">{n}</p><p className="mt-1 text-sm text-mut">{t}</p></>;

export default function Page() {
  return (
    <Motion>
      <Nav />
      <main id="top" className="mx-auto max-w-5xl space-y-24 px-5 py-12">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_280px]">
          <div>
            <p className="mb-4 text-sm"><span className="mr-2 inline-block size-2 rounded-full bg-green-500" />Open to roles, 45-day notice period</p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">I build reliable Python backends and LLM systems you can measure.</h1>
            <p className="mt-4 max-w-xl text-mut">Yogeswar Reddy Kambagiri, Software and AI Engineer. 1+ year full-time, plus an internship. Hyderabad, Bengaluru, Noida, remote or hybrid.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a className="btn !border-acc bg-acc font-medium text-bg" href={links.resume} download>Download resume</a>
              <a className="btn" href={links.github}>GitHub</a>
              <a className="btn" href={links.linkedin}>LinkedIn</a>
              <a className="btn" href={`mailto:${links.email}`}>Email</a>
              <MenuHint />
            </div>
          </div>
          <Image src="/photo.webp" alt="Portrait of Yogeswar Reddy Kambagiri" width={280} height={280} priority className="rounded-2xl border border-line max-md:order-first max-md:w-40" />
        </div>

        <section id="impact">
          <H>Impact and signals</H>
          <div className="grid gap-3 md:grid-cols-4">
            <Card><Big n="40%" t="less manual invoice review effort" /></Card>
            <Card><Big n="35%" t="lower document processing latency" /></Card>
            <Card><Big n="99%+" t="schema accuracy" /></Card>
            <Card><Big n="720+" t="LeetCode problems solved" /></Card>
            <Card className="md:col-span-2 md:row-span-2">
              <table className="w-full text-sm">
                <caption className="mb-3 text-left">RAG-LLM-Eval, offline baseline: 8 sample documents, 19 questions</caption>
                <tbody>
                  {[["Hit rate@4", 1], ["MRR", 0.9], ["Keyword coverage", 0.81], ["Abstention accuracy", 1]].map(([k, v]) => (
                    <tr key={k} className="border-t border-line">
                      <th className="py-2 text-left font-normal text-mut">{k}</th>
                      <td className="w-1/3"><div className="h-1 bg-acc" style={{ width: `${Number(v) * 100}%` }} /></td>
                      <td className="pl-3 text-right font-mono">{Number(v).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-xs text-mut">A small, easy sample set. Not production performance.</p>
            </Card>
            <Card className="md:col-span-2"><Big n="1750+" t="peak contest rating, top 10% globally, rank under 1200" /><a className="relative z-10 text-sm text-acc" href={links.leetcode}>View LeetCode profile</a></Card>
            <Card className="md:col-span-2"><p>Microsoft Certified</p><p className="mt-2 text-sm text-mut">Power BI Data Analyst Associate (PL-300)<br />Azure AI Fundamentals (AI-900)</p></Card>
          </div>
        </section>

        <section id="projects">
          <H>Projects</H>
          <div className="grid gap-3 md:grid-cols-2">
            {projects.map((p) => (
              <Card key={p.repo} className={p.wide ? "md:col-span-2" : ""}>
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <dl className="mt-3 grid gap-x-4 gap-y-2 text-sm sm:grid-cols-[6rem_1fr]">
                  <dt className="text-mut">Problem</dt><dd>{p.problem}</dd>
                  <dt className="text-mut">Approach</dt><dd>{p.approach}</dd>
                  <dt className="text-mut">Stack</dt><dd className="font-mono text-xs">{p.stack}</dd>
                  <dt className="text-mut">Outcome</dt><dd className="text-acc">{p.outcome}</dd>
                </dl>
                <details className="relative z-10 mt-4 text-sm">
                  <summary className="cursor-pointer">Show architecture</summary>
                  <ol className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs">
                    {p.flow.map((f, i) => <li key={f} className="flex items-center gap-2">{i > 0 && <span className="text-acc">→</span>}<span className="rounded border border-line px-2 py-1">{f}</span></li>)}
                  </ol>
                </details>
                <a className="relative z-10 mt-3 inline-block text-sm underline" href={`${links.github}/${p.repo}`}>View code</a>
              </Card>
            ))}
          </div>
        </section>

        <section id="trace"><H>Trace a RAG query</H><Trace /></section>

        <section id="experience">
          <H>Experience</H>
          <ol className="space-y-8 border-l border-line pl-6">
            {jobs.map((j) => (
              <li key={j.org} className="relative">
                <span className="absolute -left-[29px] top-2 size-2 rounded-full bg-acc" />
                <p className="font-mono text-xs text-mut">{j.when}</p>
                <h3 className="font-semibold">{j.role}</h3>
                <p className="text-sm text-mut">{j.org}</p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm">{j.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-mut">B.Tech in Computer Science and Engineering, Lovely Professional University, 2024. CGPA 8.5/10.</p>
        </section>

        <section id="skills">
          <H>Skills</H>
          <div className="grid gap-3 md:grid-cols-3">
            {Object.entries(skills).map(([k, v]) => <Card key={k}><h3 className="mb-2 font-medium">{k}</h3><p className="font-mono text-xs leading-6 text-mut">{v}</p></Card>)}
          </div>
        </section>

        <section id="contact" className="border-t border-line pt-10">
          <H>Let’s talk</H>
          <p className="mb-4 text-mut">{links.email}</p>
          <div className="flex flex-wrap gap-2"><CopyEmail /><a className="btn" href={links.linkedin}>LinkedIn</a><a className="btn" href={links.github}>GitHub</a></div>
        </section>
      </main>
    </Motion>
  );
}
