export const links = {
  email: "yogeswarreddy0105@gmail.com",
  github: "https://github.com/yogeswar-reddy01",
  linkedin: "https://www.linkedin.com/in/kyog01/",
  leetcode: "https://leetcode.com/u/Yoks1729/",
  resume: "/resume.pdf",
};
export const person = {
  name: "Yogeswar Reddy Kambagiri",
  jobTitle: "Software and AI Engineer",
  sameAs: ["https://github.com/yogeswar-reddy01", "https://www.linkedin.com/in/kyog01/"],
};
export const profile = {
  headline: "I build reliable Python backends and LLM systems you can measure.",
  summary: "Yogeswar Reddy Kambagiri, Software and AI Engineer. 1+ year full-time, plus an internship. Hyderabad, Bengaluru, Noida, remote or hybrid.",
  availability: "Open to roles, 45-day notice period",
  statusLabel: "Open to roles",
  portraitLocation: "Hyderabad, India",
  education: "B.Tech in Computer Science and Engineering, Lovely Professional University, 2024. CGPA 8.5/10.",
  certifications: ["Power BI Data Analyst Associate (PL-300)", "Azure AI Fundamentals (AI-900)"],
};
export const sections = ["impact", "projects", "trace", "experience", "skills", "contact"];
export const projects = [
  { repo: "RAG-LLM-Eval", name: "RAG-LLM-Eval", wide: true,
    problem: "LLM answers are usually judged by eye.",
    approach: "Hybrid retrieval with an evaluation harness behind a FastAPI API and a CI quality gate. It abstains when nothing relevant is found.",
    flow: ["Query rewrite", "Multi-query", "Dense + BM25", "RRF fusion", "Relevance filter", "Cited answer or abstain"],
    stack: "Python, FastAPI, LangChain, LangSmith, Docker",
    outcome: "offline baseline: 8 sample documents, 19 questions; hit rate@4 1.00, MRR 0.90",
    decisions: "TODO: Add the implementation decisions and trade-offs you want recruiters to know.",
    next: "TODO: Add the next improvement you would make." },
  { repo: "enterprise-rag-document-assistant", name: "Enterprise RAG Document Assistant", wide: true,
    problem: "Teams need grounded answers from internal documents, filtered by role.",
    approach: "The user picks a role in the UI; ChromaDB metadata pre-filtering limits retrieval by department. No login.",
    flow: ["Role selection", "Metadata pre-filter", "ChromaDB retrieval", "Gemini", "Cited answer"],
    stack: "FastAPI, LangChain, LangGraph, Gemini, ChromaDB, SQLite, React, Vite, Tailwind",
    outcome: "23/23 end-to-end checks passing",
    decisions: "TODO: Add the implementation decisions and trade-offs you want recruiters to know.",
    next: "TODO: Add the next improvement you would make." },
  { repo: "youtube_video_eval_bot", name: "YouTube Video Eval Bot", wide: false,
    problem: "Finding answers inside long videos is slow.",
    approach: "Hybrid retrieval and cross-encoder reranking over timestamped transcripts.",
    flow: ["Transcript", "BM25 + Qdrant", "Cross-encoder", "Phi-3", "Timestamped answer"],
    stack: "Python, LangGraph, FastAPI, Qdrant, Ollama, LangSmith, RAGAS",
    outcome: "Traced with LangSmith, evaluated with RAGAS; scores not yet published",
    decisions: "TODO: Add the implementation decisions and trade-offs you want recruiters to know.",
    next: "TODO: Add the next improvement you would make." },
  { repo: "Resume_Screening", name: "Resume Screening", wide: false,
    problem: "Keyword matching misses relevant candidates.",
    approach: "Ranks resumes against a job description by semantic similarity.",
    flow: ["Preprocess", "Embed", "Similarity", "Ranking"],
    stack: "Python, Sentence Transformers, NLP",
    outcome: "Working ranking pipeline; not yet benchmarked",
    decisions: "TODO: Add the implementation decisions and trade-offs you want recruiters to know.",
    next: "TODO: Add the next improvement you would make." },
];
export const impactMetrics = [
  { value: "40%", label: "less manual invoice review effort" },
  { value: "35%", label: "lower document processing latency" },
  { value: "99%+", label: "schema accuracy" },
  { value: "720+", label: "LeetCode problems solved" },
  { value: "1750+", label: "peak contest rating, top 10% globally, rank under 1200" },
];
export const ragBaseline = {
  sampleDocuments: 8,
  questions: 19,
  metrics: [["Hit rate@4", 1], ["MRR", 0.9], ["Keyword coverage", 0.81], ["Abstention accuracy", 1]] as const,
  note: "A small, easy sample set. Not production performance.",
};
export const jobs = [
  { role: "Software Engineer (Project Engineer)", org: "Wipro, for a global banking client", when: "Sep 2025 – Present",
    points: ["Cut manual invoice review effort by 40% with Python, FastAPI and LangGraph orchestration.",
      "Cut document processing latency by 35% with modular ingestion and API pipelines.",
      "Reached 99%+ schema accuracy with rule-based validation and LLM guardrails."] },
  { role: "AI / Software Engineering Intern", org: "OPQ Tech", when: "Aug 2024 – Feb 2025",
    points: ["Built semantic search and OCR/PDF extraction pipelines with FastAPI, PyTorch and ChromaDB.",
      "Wrote typed REST endpoints, SQL validation queries and PyTest regression suites."] },
];
export const skills: Record<string, string[]> = {
  "Languages and backend": ["Python", "C++", "SQL", "JavaScript", "FastAPI", "REST", "React", "Tailwind"],
  "GenAI and ML": ["LangChain", "LangGraph", "Gemini", "Azure OpenAI", "Ollama", "Sentence Transformers", "RAGAS", "LangSmith"],
  "Data, cloud and DevOps": ["ChromaDB", "Qdrant", "PostgreSQL", "AWS", "Azure", "Docker", "Linux", "CI/CD", "PyTest", "Git"],
};
// SAMPLE DATA: replace with real /query output, then set isSample to false.
export const isSample = true;
export const traces = {
  Answerable: { q: "What is reciprocal rank fusion?", steps: [
    ["Rewrite", "reciprocal rank fusion definition"],
    ["Hybrid search", "Dense and BM25 each return candidate chunks"],
    ["Fusion", "RRF merges both ranked lists"],
    ["Filtering", "Low-relevance chunks are dropped"],
    ["Cited answer", "It combines ranked lists by summing reciprocal ranks. [sample-doc]"]] },
  Unanswerable: { q: "What is the office Wi-Fi password?", steps: [
    ["Rewrite", "office Wi-Fi password"],
    ["Hybrid search", "Candidates are only weakly related"],
    ["Fusion", "RRF merges both ranked lists"],
    ["Filtering", "No chunk passes the threshold"],
    ["Abstention", "I don't know."]] },
};
