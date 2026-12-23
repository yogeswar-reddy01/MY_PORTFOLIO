import { CopyEmail, Footer, Nav } from "@/components/ui";
import { Hero } from "@/components/hero/Hero";
import { Updates } from "@/components/Updates";
import { Contact } from "@/components/Contact";
import { ProjectCard } from "@/components/ProjectCard";
import { certificates, jobs, links, profile, projects, strengths } from "@/lib/data";

export const metadata = {alternates: {canonical:"/"}};
export const revalidate = 3600;

export default function Page() {
  return <>
    <Nav />
    <main id="main-content" className="wrap">
      <Hero />
      <section id="projects" className="block-section">
        <div className="heading"><h2>Selected projects</h2><a href={links.github}>GitHub ↗</a></div>
        <div className="grid gap-4 md:grid-cols-2">
          {projects.slice(0,2).map(p => <ProjectCard key={p.repo} project={p}/>)}
        </div>
        <details className="more">
          <summary>More projects ({projects.length - 2}) · Document assistant, video Q&amp;A and résumé screening</summary>
          <div className="grid gap-4 md:grid-cols-2">
            {projects.slice(2).map(p => <ProjectCard key={p.repo} project={p}/>)}
          </div>
        </details>
      </section>
      <section id="experience" className="block-section">
        <h2>Experience</h2>
        {jobs.map(j=><article className="job" key={j.org}>
          <p>{j.when}</p>
          <div><h3>{j.role}</h3><strong>{j.org}</strong>
          {j.scale && <p>{j.scale}</p>}
          <ul className="mt-3 list-disc space-y-1 pl-5">{j.points.map(p=><li key={p}>{p}</li>)}</ul>
          <p className="mt-3 text-sm font-medium">{j.stack}</p></div>
        </article>)}
      </section>
      <section id="about" className="block-section">
        <h2>About me</h2>
        <div className="max-w-3xl space-y-2 leading-7">
          <p>I studied computer science at Lovely Professional University and started my career at OPQ Tech building search and document extraction tools.</p>
          {profile.gap && <p>{profile.gap}</p>}
          <p>At Wipro, I build Python services that validate invoices and flag exceptions for review.</p>
          <p>I’m looking for backend or AI engineering roles focused on retrieval-augmented generation (RAG) and document AI.</p>
        </div>
        <article className="job mt-4"><p>Education</p><div>{profile.education}</div></article>
        <article className="job"><p>Microsoft certifications</p><div>
          {certificates.map((c,i)=><div key={c.name} className={i?"text-sm text-mut mt-2":"font-semibold"}>
            {c.url ? <a href={c.url}>{c.name} ↗</a> : c.name}
          </div>)}
        </div></article>
      </section>
      <section id="skills" className="block-section">
        <h2>Technical skills</h2>
        {Object.entries(strengths).map(([level,items])=><div className="job" key={level}>
          <h3>{level}</h3><div className="flex flex-wrap gap-2">{items.map(item=><span key={item} className="skill-pill">{item}</span>)}</div>
        </div>)}
        <a className="mt-5 inline-block font-semibold" href={links.leetcode}>720+ LeetCode problems solved · 1750+ peak rating ↗</a>
      </section>
      <Updates/>
      <section id="contact" className="block-section grid gap-8 md:grid-cols-2">
        <div><h2>Get in touch</h2>
          <a className="underline underline-offset-4" href={"mailto:"+links.email}>{links.email}</a>
          <div className="mt-5 flex flex-wrap gap-3">
            <CopyEmail/><a className="btn" href={links.resume} target="_blank" rel="noreferrer">View resume ↗</a>
          </div>
        </div>
        <Contact/>
      </section>
    </main>
    <Footer/>
  </>;
}
