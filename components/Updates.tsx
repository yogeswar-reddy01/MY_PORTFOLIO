import { links } from "@/lib/data";
import { Icon } from "./Icon";

// Public GitHub push dates to display if GitHub is unavailable.
const snapshot = [
  { name: "tenglish_customer_support", pushed_at: "2026-12-19" },
  { name: "RAG-LLM-Eval", pushed_at: "2026-12-15" },
  { name: "Resume_Screening", pushed_at: "2026-12-12" },
];
const labels: Record<string, {title: string; icon: "chat" | "layers" | "file"}> = {
  tenglish_customer_support: { title: "Tenglish Support Audit", icon: "chat" },
  "RAG-LLM-Eval": { title: "RAG-LLM-Eval", icon: "layers" },
  Resume_Screening: { title: "Resume Screening", icon: "file" },
};
type Repo = typeof snapshot[number] & {fork?: boolean; archived?: boolean};
async function recentProjects(): Promise<Repo[]> {
  try {
    const owner = links.github.split("/").pop();
    const res = await fetch(`https://api.github.com/users/${owner}/repos?sort=pushed&per_page=100`, {
      next: { revalidate: 3600 }, signal: AbortSignal.timeout(3000),
    });
    if (res.ok) {
      const repos: Repo[] = await res.json();
      return repos.filter(r => !r.fork && !r.archived && r.name !== owner &&
        r.name !== "MY_PORTFOLIO" && r.pushed_at).slice(0,3);
    }
  } catch { /* Use the verified snapshot when offline. */ }
  return snapshot;
}
export async function Updates() {
  const repos = await recentProjects();
  return <section id="updates" className="block-section">
    <div className="heading">
      <h2><Icon name="sun" size={30}/>Latest updates</h2>
      <a href={links.github + "?tab=repositories&sort=pushed"} target="_blank" rel="noreferrer">View GitHub <Icon name="arrow" size={16}/></a>
    </div>
    <div className="updates">
      {repos.map((repo) => <a className="card update" key={repo.name} href={links.github + "/" + repo.name} target="_blank" rel="noreferrer">
        <span className="tile"><Icon name={labels[repo.name]?.icon ?? "github"} size={24}/></span>
        <div><time dateTime={repo.pushed_at}>{new Date(repo.pushed_at).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"})}</time>
        <h3>{labels[repo.name]?.title ?? repo.name.replaceAll("_"," ")}</h3></div>
        <Icon name="arrow" size={17}/>
      </a>)}
    </div>
  </section>;
}
