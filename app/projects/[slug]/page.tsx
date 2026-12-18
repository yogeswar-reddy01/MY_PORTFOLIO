import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Nav } from "@/components/ui";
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
    openGraph: { title: project.name, description: project.problem, type: "article" },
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
          <p className="mb-3 mt-10 font-mono text-xs uppercase tracking-[0.16em] text-acc">Project case study</p>
          <h1 className="text-balance text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">{project.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-mut">{project.problem}</p>
        </div>

        <Detail title="Problem"><p className="leading-7">{project.problem}</p></Detail>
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
        <Detail title="Key decisions and trade-offs"><p className="leading-7">{project.decisions}</p></Detail>
        <Detail title="Stack"><p className="font-mono text-sm leading-7">{project.stack}</p></Detail>
        <Detail title="Verified outcome"><p className="leading-7 text-acc">{project.outcome}</p></Detail>
        <Detail title="What I would improve next"><p className="leading-7">{project.next}</p></Detail>
        <Detail title="Code">
          <a className="btn inline-flex" href={`${links.github}/${project.repo}`} target="_blank" rel="noreferrer">
            View repository <span className="ml-2" aria-hidden="true">↗</span>
          </a>
        </Detail>
      </main>
      <Footer />
    </>
  );
}
