import { Card, CopyEmail, CountUp, Footer, Nav, Trace } from "@/components/ui";
import { Hero } from "@/components/hero/Hero";
import { Reveal } from "@/components/hero/Reveal";
import { SkillsFilter } from "@/components/SkillsFilter";
import { impactMetrics, jobs, links, profile, projects, ragBaseline } from "@/lib/data";

const H = ({ children }: { children: string }) => <h2 className="mb-6 text-2xl font-semibold tracking-tight">{children}</h2>;
const Big = ({ value, label }: { value: string; label: string }) => (
  <>
    <p className="metric-number font-mono text-3xl"><CountUp value={value} /></p>
    <p className="mt-1 text-sm text-mut">{label}</p>
  </>
);

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main-content" className="mx-auto max-w-6xl space-y-24 px-5 py-12 sm:space-y-28 sm:py-16">
        <Hero />

        <Reveal>
          <section id="impact">
            <H>Impact and signals</H>
            <div className="grid auto-rows-fr gap-3 md:grid-cols-4 md:grid-flow-dense">
              {impactMetrics.slice(0, 3).map((metric) => (
                <Card key={metric.label}><Big value={metric.value} label={metric.label} /></Card>
              ))}
              <Card className="md:col-span-2 md:row-span-2">
                <table className="w-full text-sm">
                  <caption className="mb-3 text-left">RAG-LLM-Eval, offline baseline: {ragBaseline.sampleDocuments} sample documents, {ragBaseline.questions} questions</caption>
                  <tbody>
                    {ragBaseline.metrics.map(([label, value]) => (
                      <tr key={label} className="border-t border-line">
                        <th scope="row" className="py-2 text-left font-normal text-mut">{label}</th>
                        <td className="w-1/3"><div className="rag-progress-track h-1"><div className="rag-progress-bar h-full bg-acc" style={{ width: `${value * 100}%` }} /></div></td>
                        <td className="pl-3 text-right font-mono">{value.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-3 text-xs text-mut">{ragBaseline.note}</p>
              </Card>
              <Card className="md:col-span-2"><Big value={impactMetrics[3].value} label={impactMetrics[3].label} /></Card>
              <Card className="md:col-span-2">
                <Big value={impactMetrics[4].value} label={impactMetrics[4].label} />
                <a className="relative z-10 mt-2 inline-block text-sm text-acc" href={links.leetcode}>View LeetCode profile</a>
              </Card>
              <Card className="md:col-span-2">
                <p>Microsoft Certified</p>
                <p className="mt-2 text-sm text-mut">{profile.certifications.map((certification) => <span className="block" key={certification}>{certification}</span>)}</p>
              </Card>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section id="projects">
            <H>Projects</H>
            <div className="grid gap-3 md:grid-cols-2">
              {projects.map((project) => (
                <Card key={project.repo} className={project.wide ? "md:col-span-2" : ""}>
                  <h3 className="text-lg font-semibold">{project.name}</h3>
                  <dl className="mt-3 grid gap-x-4 gap-y-2 text-sm sm:grid-cols-[6rem_1fr]">
                    <dt className="text-mut">Problem</dt><dd>{project.problem}</dd>
                    <dt className="text-mut">Approach</dt><dd>{project.approach}</dd>
                    <dt className="text-mut">Stack</dt><dd className="font-mono text-xs">{project.stack}</dd>
                    <dt className="text-mut">Outcome</dt><dd className="text-acc">{project.outcome}</dd>
                  </dl>
                  <details className="relative z-10 mt-4 text-sm">
                    <summary className="cursor-pointer">Show architecture</summary>
                    <ol className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs">
                      {project.flow.map((step, index) => <li key={step} className="flex items-center gap-2">{index > 0 && <span className="text-acc" aria-hidden="true">→</span>}<span className="rounded border border-line px-2 py-1">{step}</span></li>)}
                    </ol>
                  </details>
                  <a className="relative z-10 mt-3 inline-block text-sm underline" href={`${links.github}/${project.repo}`}>View code</a>
                  <a className="relative z-10 ml-4 mt-3 inline-block text-sm text-acc underline" href={`/projects/${project.repo}`}>Read case study</a>
                </Card>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section id="trace">
            <H>Trace a RAG query</H>
            <p className="mb-5 max-w-2xl text-sm leading-6 text-mut">Follow the sample from query rewrite through hybrid retrieval, fusion, relevance filtering, and a cited answer or abstention.</p>
            <Trace />
          </section>
        </Reveal>

        <Reveal>
          <section id="experience">
            <H>Experience</H>
            <ol className="space-y-8 border-l border-line pl-6">
              {jobs.map((job) => (
                <li key={job.org} className="relative">
                  <span className="absolute -left-[29px] top-2 size-2 rounded-full bg-acc" />
                  <p className="font-mono text-xs text-mut">{job.when}</p>
                  <h3 className="font-semibold">{job.role}</h3>
                  <p className="text-sm text-mut">{job.org}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm">{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-sm text-mut">{profile.education}</p>
          </section>
        </Reveal>

        <Reveal>
          <section id="skills">
            <H>Skills</H>
            <SkillsFilter />
          </section>
        </Reveal>

        <Reveal>
          <section id="contact" className="border-t border-line pt-10">
            <H>Let’s talk</H>
            <p className="mb-4 text-mut">{links.email}</p>
            <div className="flex flex-wrap gap-2"><CopyEmail /><a className="btn" href={links.linkedin}>LinkedIn</a><a className="btn" href={links.github}>GitHub</a></div>
          </section>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
