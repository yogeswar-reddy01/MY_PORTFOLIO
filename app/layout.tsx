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
  description: "Yogeswar Reddy Kambagiri, Software Engineer at Wipro in Hyderabad. Explore Python backends, document AI projects, evaluation results and my résumé.",
  applicationName: "Yogeswar Reddy Kambagiri — Portfolio",
  openGraph: {
    title: `${person.name} | ${person.jobTitle}`,
    description: "Yogeswar Reddy Kambagiri, Software Engineer at Wipro in Hyderabad. Explore Python backends, document AI projects, evaluation results and my résumé.",
    type: "website",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: `${person.name} | ${person.jobTitle}`,
    description: "Yogeswar Reddy Kambagiri, Software Engineer at Wipro in Hyderabad. Explore Python backends, document AI projects, evaluation results and my résumé.",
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
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.theme==="dark")document.documentElement.classList.add("dark")}catch(e){}` }} />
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
