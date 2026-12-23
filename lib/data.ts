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
  portraitLocation: "Hyderabad, India",
  education: "B.Tech in Computer Science and Engineering, Lovely Professional University, 2024. CGPA 8.5/10.",
  gap: "", // TODO: Confirm one sentence about Feb–Sep 2025.
};
export const certificates = [
  { name: "Azure AI Fundamentals (AI-900)", url: "" }, // TODO: Microsoft credential URL
  { name: "Power BI Data Analyst Associate (PL-300)", url: "" }, // TODO: Microsoft credential URL
];
export const sections = ["projects", "experience", "about", "skills", "updates", "contact"];

export type Project = {
  repo: string; name: string; created: string; role: string; metric: string;
  problem: string; flow: [string,string,string]; approach: string; scale: string;
  tradeoff: string; failure: string; outcome: string; next: string;
  stack: string; demo?: string;
};

// Dates refer to GitHub repository creation. Roles describe the engineering work.
// TODO: Confirm each project role and add any other demo or walkthrough URLs.
export const projects: Project[] = [
  {
    repo: "RAG-LLM-Eval", name: "RAG-LLM-Eval", created: "Dec 2026", role: "Backend & evaluation",
    metric: "16/16 retrieval hits in the top 4",
    problem: "A fluent answer can hide a retrieval error. I needed a repeatable way to catch regressions before shipping changes.",
    flow: ["Query", "Hybrid search", "Quality checks"],
    approach: "FastAPI rewrites the query, combines keyword and vector matches with reciprocal rank fusion, then filters weak results. A CI check tests retrieval and abstention separately.",
    scale: "8 sample documents and 19 questions. The 16 answerable and 3 unanswerable questions were written alongside the documents, so this is an easy offline test.",
    tradeoff: "Hash-based embeddings and extractive answers keep the baseline reproducible without API calls. They cannot predict how a hosted model will perform.",
    failure: "A search can return a nearest match even for an unrelated question. The relevance filter rejects weak matches, and CI checks that the system declines to answer.",
    outcome: "All 16 answerable queries found the intended document in the first four results. Mean reciprocal rank was 0.90. The system declined all 3 unsupported queries.",
    next: "Test on independently written questions, include plausible but incorrect documents, and compare models on the same held-out set.",
    stack: "Python, FastAPI, LangChain, LangSmith, Docker",
  },
  {
    repo: "tenglish_customer_support", name: "Tenglish Support Audit", created: "Dec 2026", role: "Data quality & evaluation",
    metric: "743 off-domain rows in 20,000",
    problem: "After fine-tuning, the model did better on a general evaluation but worse on the intended support task. Was the dataset testing the right thing?",
    flow: ["20k rows", "Data audit", "JSON checks"],
    approach: "Python scripts flag off-domain examples, remove duplicates and check whether responses parse as JSON with exactly the six required keys.",
    scale: "20,000 source rows, 19,021 clean unique rows and a separate 300-row evaluation sample.",
    tradeoff: "Locking the sample makes comparisons repeatable. Only 51 of its 300 rows are marked Tenglish, which limits conclusions about Tenglish support.",
    failure: "Target win rate fell from 62% to 39%. The audit isolated 743 off-domain rows and produced a cleaned dataset. A recovery in model performance has yet to be demonstrated.",
    outcome: "3.72% of source rows were flagged. On the evaluation sample, 9% of completions parsed as JSON and 5.67% matched the exact schema.",
    next: "Create a support-only test split and compare the original and cleaned training runs against it.",
    stack: "Python, JSONL, Schema validation",
  },
  {
    repo: "enterprise-rag-document-assistant", name: "Enterprise RAG Document Assistant", created: "Dec 2026", role: "Full-stack development",
    metric: "23/23 end-to-end checks passed",
    problem: "People need cited answers from company documents without retrieving passages from unrelated departments.",
    flow: ["Role", "Access filter", "Cited answer"],
    approach: "The React interface sends a selected role to FastAPI. ChromaDB filters documents by department before ranking. Gemini answers from the selected passages, and the server attaches citations from metadata.",
    scale: "8 sample documents across 4 departments. The test suite also uploads a restricted HR document.",
    tradeoff: "Selecting a role makes the demo easy to try. Without login, the server cannot verify who selected that role.",
    failure: "Filtering after retrieval can leave no usable passages when restricted documents dominate the results. Filtering before ranking keeps the entire candidate set in scope.",
    outcome: "All 23 checks passed, covering cross-role retrieval, history isolation, invalid roles and deletion.",
    next: "Derive roles from authenticated accounts and enforce permissions for uploads and deletions.",
    stack: "FastAPI, ChromaDB, Gemini, SQLite, React",
    demo: "https://enterprise-rag-document-assistant.vercel.app/",
  },
  {
    repo: "youtube_video_eval_bot", name: "YouTube Video Eval Bot", created: "Dec 2026", role: "Retrieval & API development",
    metric: "0.71 mean answer relevance",
    problem: "A video answer is hard to verify when the viewer has to scrub through a long recording to find the source.",
    flow: ["Captions", "Reranking", "Time links"],
    approach: "The API indexes English captions with timestamps. It merges BM25 and Qdrant matches, removes duplicates and reranks chunks with a cross-encoder before answering.",
    scale: "40-word transcript windows and 20 questions in the published RAGAS evaluation.",
    tradeoff: "Chunk-level timestamps give a useful starting point but can land several seconds before the relevant words.",
    failure: "A model can invent timestamps. The service maps each sentence to the best matching transcript chunk and uses its stored start time.",
    outcome: "Mean answer relevance was 0.71 across 20 questions. Only 4 had valid faithfulness scores, so their 0.75 mean does not describe the full set.",
    next: "Resolve the 16 missing faithfulness scores and measure the time difference between each link and a manually marked answer.",
    stack: "Python, LangGraph, FastAPI, Qdrant, Ollama, RAGAS",
  },
  {
    repo: "Resume_Screening", name: "Resume Screening", created: "Jun 2025", role: "NLP & application development",
    metric: "1 similarity score per readable PDF",
    problem: "A keyword search misses related terms when a résumé and a job description use different wording.",
    flow: ["PDF text", "Embeddings", "Ranked list"],
    approach: "The Streamlit app extracts text from each PDF, encodes the job description and résumés together, then ranks documents by cosine similarity.",
    scale: "One job description per batch of text-based PDFs. Batch capacity and ranking quality have yet to be measured.",
    tradeoff: "A single score is easy to compare but can obscure missing requirements. It measures text similarity and cannot establish candidate suitability.",
    failure: "Scanned or unreadable PDFs can produce empty text. The pipeline skips empty extractions and stops with a message when no readable files remain.",
    outcome: "The reviewer can export ranked filenames and similarity scores to Excel. There is no validated accuracy figure.",
    next: "Show skipped files, add OCR and compare rankings against human judgments before using the tool in hiring.",
    stack: "Python, Sentence Transformers, Streamlit, pdfplumber",
  },
];
export const jobs = [
  { role: "Software Engineer (Project Engineer)", org: "Wipro, for a global banking client", when: "Sep 2025 – Present",
    stack: "Python · FastAPI · LangGraph · Docker · PyTest · LangSmith",
    scale: "", // TODO: Confirm invoices/day, users and team size.
    points: ["Cut manual invoice review effort by 40% with Python, FastAPI and LangGraph orchestration.",
      "Cut document processing latency by 35% with modular ingestion and API pipelines.",
      "Reached 99%+ schema accuracy with rule-based validation and LLM guardrails."] },
  { role: "AI / Software Engineering Intern", org: "OPQ Tech", when: "Aug 2024 – Feb 2025",
    stack: "Python · FastAPI · PyTorch · ChromaDB · SQL · PyTest",
    scale: "", // TODO: Confirm documents/day, users and team size.
    points: ["Built semantic search and OCR/PDF extraction pipelines with FastAPI, PyTorch and ChromaDB.",
      "Wrote typed REST endpoints, SQL validation queries and PyTest regression suites."] },
];
export const strengths = {
  Core: ["Python", "FastAPI", "REST APIs", "SQL", "RAG", "LangGraph", "Document AI", "PyTest"],
  "Working knowledge": ["C++", "JavaScript", "React", "PyTorch", "Qdrant", "Docker", "AWS", "Azure", "CI/CD"],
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
