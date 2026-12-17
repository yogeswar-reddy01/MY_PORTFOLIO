import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yogeswar Reddy Kambagiri | Software & AI Engineer",
  description: "Python/FastAPI backends and evaluated LLM/RAG workflows.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.theme==="light")document.documentElement.classList.add("light")}catch(e){}` }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
