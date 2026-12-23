import { links, type Project } from "@/lib/data";

export function ProjectCard({project: p}: {project: Project}) {
  return <article className="card project">
    <div className="byline">Repo created {p.created} · {p.role}</div>
    <h3><a href={"/projects/"+p.repo}>{p.name}</a></h3>
    <strong>{p.metric}</strong>
    <ol className="diagram" aria-label="Architecture">
      {p.flow.map((step, i) => <li key={step}>
        <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
          <path d={[
            "M6 3h13l7 7v19H6zM19 3v8h7M11 16h10m-10 6h7",
            "M16 2l13 7-13 7L3 9zM3 16l13 7 13-7M3 23l13 7 13-7",
            "M4 5h24v22H4zM10 16l4 4 8-9",
          ][i]}/>
        </svg>{step}
      </li>)}
    </ol>
    <p>{p.problem}</p>
    <div className="project-links">
      <a href={"/projects/"+p.repo} aria-label={"Read case study for "+p.name}>Case study →</a>
      <a href={links.github+"/"+p.repo} aria-label={p.name+" on GitHub"}>GitHub ↗</a>
      {p.demo && <a href={p.demo}>Live demo ↗</a>}
      {p.repo==="RAG-LLM-Eval" && <a href={"/projects/"+p.repo+"#example"}>Walkthrough →</a>}
    </div>
  </article>;
}
