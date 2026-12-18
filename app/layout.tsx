import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { MotionProvider } from "@/components/MotionProvider";
import { links, person } from "@/lib/data";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${person.name} | ${person.jobTitle}`, template: `%s` },
  description: "Python/FastAPI backends and evaluated LLM/RAG workflows.",
  applicationName: "Yogeswar Reddy Kambagiri — Portfolio",
  openGraph: {
    title: `${person.name} | ${person.jobTitle}`,
    description: "Python/FastAPI backends and evaluated LLM/RAG workflows.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${person.name} | ${person.jobTitle}`,
    description: "Python/FastAPI backends and evaluated LLM/RAG workflows.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    jobTitle: person.jobTitle,
    email: `mailto:${links.email}`,
    sameAs: person.sameAs,
  };
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.theme==="light")document.documentElement.classList.add("light")}catch(e){}` }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }} />
      </head>
      <body className="font-sans antialiased">
        <MotionProvider>
          <a className="skip-link" href="#main-content">Skip to content</a>
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
