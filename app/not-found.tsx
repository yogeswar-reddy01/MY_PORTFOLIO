import Link from "next/link";
import { Footer, Nav } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main-content" className="mx-auto flex min-h-[65vh] max-w-4xl flex-col justify-center px-5 py-16">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-acc">404 · Not found</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">This page isn’t in the pipeline.</h1>
        <p className="mt-3 max-w-lg text-mut">The page may have moved, or the address may be incorrect.</p>
        <Link className="btn mt-6 w-fit" href="/">Back to portfolio</Link>
      </main>
      <Footer />
    </>
  );
}
