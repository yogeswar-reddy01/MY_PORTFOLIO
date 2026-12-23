import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Nav, Trace } from "@/components/ui";
import { links, projects } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };
type Project = (typeof projects)[number];

function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.repo === slug);
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.repo }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.name} | Yogeswar Reddy Kambagiri`,
    description: project.problem,
    alternates: {canonical: "/projects/"+project.repo},
    openGraph: { title: project.name, description: project.problem, type: "article", url: "/projects/"+project.repo },
  };
}

function Detail({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="border-t border-line pt-6">
    <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-mut">{title}</h2>
    {children}
  </section>;
}

export default async function ProjectCaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <Nav />
      <main id="main-content" className="mx-auto max-w-4xl space-y-10 px-5 py-16">
        <div>
          <Link className="text-sm text-mut hover:text-fg" href="/#projects">← All projects</Link>
          <p className="mb-3 mt-10 font-mono text-xs uppercase tracking-[0.16em] text-acc">Repo created {project.created} · {project.role}</p>
          <h1 className="text-balance text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">{project.name}</h1>
          <p className="mt-4 text-xl text-acc">{project.metric}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn primary" href={links.github+"/"+project.repo}>GitHub ↗</a>
            {project.demo && <a className="btn" href={project.demo}>Live demo ↗</a>}
          </div>
          {project.demo && <p className="mt-3 text-sm text-mut">The demo can take up to a minute to wake up. Use sample documents only.</p>}
        </div>


        <Detail title="Problem"><p>{project.problem}</p></Detail>
        <Detail title="Architecture">
          <p className="mb-5 leading-7 text-mut">{project.approach}</p>
          <ol className="flex flex-wrap items-center gap-2" aria-label={`${project.name} architecture flow`}>
            {project.flow.map((step, index) => (
              <li key={step} className="flex items-center gap-2">
                <div className="card flex min-h-20 items-center gap-3 !p-4">
                  <span className="font-mono text-xs text-acc">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-sm">{step}</span>
                </div>
                {index < project.flow.length - 1 && <span className="text-acc" aria-hidden="true">→</span>}
              </li>
            ))}
          </ol>
        </Detail>
        <Detail title="Scale">{project.scale}</Detail>
        <Detail title="Trade-off">{project.tradeoff}</Detail>
        <Detail title="Failure mode and response">{project.failure}</Detail>
        <Detail title="Results">{project.outcome}</Detail>
        {project.repo === "RAG-LLM-Eval" && <div id="example"><Trace /></div>}
        <Detail title="What I’d change">{project.next}</Detail>
        <Detail title="Stack">{project.stack}</Detail>
      </main>
      <Footer />
    </>
  );
}
