export interface Project {
  slug: string;
  title: string;
  summary: string;
  /** Search and social description, under 160 characters. */
  metaDescription: string;
  body: string[];
  facts: { label: string; value: string }[];
  /** Real stages the data passes through, in order. */
  pipeline: { title: string; detail: string }[];
  tools: string[];
  liveUrl?: string;
  liveLabel?: string;
  codeUrl?: string;
  relatedArticle?: string;
}

export const projectsData: Project[] = [
  {
    slug: "documentforge",
    title: "DocumentForge",
    summary:
      "PDF and image tools that run inside your browser, so tax returns, contracts and passports never get uploaded to anyone's server.",
    metaDescription:
      "DocumentForge is a set of PDF and image tools that run entirely in the browser. No uploads, no account, and correct Hindi, Bengali and ₹ rendering.",
    body: [
      "Most free PDF sites upload your file, process it on their server and ask you to trust them with it. DocumentForge does the work on your own device. The page loads, and everything after that happens in the browser tab.",
      "It also handles a problem many converters get wrong: Devanagari, Bengali, Tamil and the ₹ sign often come out as question marks or broken letters. DocumentForge lets the browser's own text engine lay out those scripts, so they come out the way they went in.",
    ],
    facts: [
      { label: "Files uploaded", value: "None" },
      { label: "Account needed", value: "No" },
      { label: "Tools", value: "30+" },
    ],
    pipeline: [
      { title: "Open", detail: "The browser reads your file straight into the tab's memory. No network request carries it." },
      { title: "Process", detail: "QPDF, compiled to WebAssembly, encrypts, unlocks and repairs. pdf-lib handles merging, splitting and page edits." },
      { title: "Lay out text", detail: "The browser's own text engine shapes Indic scripts and the ₹ sign before they are placed on the page." },
      { title: "Save", detail: "The finished file is written from memory to your downloads folder." },
    ],
    tools: ["React", "Vite", "WebAssembly", "QPDF", "pdf-lib", "Tesseract.js", "Cloudflare"],
    liveUrl: "https://documentforge.in/",
    liveLabel: "Open DocumentForge",
    relatedArticle: "documentforge-client-side-wasm-pdf-engine",
  },
  {
    slug: "chat-with-pdf",
    title: "ChatWithPDF",
    summary:
      "Ask a long PDF a question in plain English and get an answer drawn from the passages that actually mention it.",
    metaDescription:
      "ChatWithPDF answers questions about long PDFs using retrieval-augmented generation with FAISS and Hugging Face embeddings. 4.72 ms average retrieval.",
    body: [
      "Language models can't hold a long document in their head, and they guess when they don't know. ChatWithPDF splits a PDF into passages, finds the few that relate to your question, and gives only those to the model.",
      "Finding the right passages takes 4.72 ms on average. LangSmith traces showed where the time was going, and tuning the retrieval step cut the full question-to-answer time by 15%.",
    ],
    facts: [
      { label: "Average retrieval", value: "4.72 ms" },
      { label: "Turnaround time", value: "15% lower" },
      { label: "Embedding size", value: "384" },
    ],
    pipeline: [
      { title: "Split", detail: "Each PDF is cut into 1,000-character passages that overlap by 200, so no sentence loses its context." },
      { title: "Embed", detail: "all-MiniLM-L6-v2 turns every passage into a 384-number vector that captures its meaning." },
      { title: "Search", detail: "FAISS compares your question with every passage and returns the closest ones." },
      { title: "Answer", detail: "The model sees those passages and the recent conversation, then writes the reply." },
    ],
    tools: ["Python", "LangChain", "FAISS", "Hugging Face", "Streamlit", "LangSmith"],
    liveUrl: "https://chatwithpdf-rag-b6wpkqmqhc29qwlcbadkry.streamlit.app/",
    liveLabel: "Try the demo",
    codeUrl: "https://github.com/AnimeshBasak-14/ChatWithPDF-RAG",
  },
];

export const getProject = (slug: string) => projectsData.find((project) => project.slug === slug);

export const conformanceProject = {
  title: "Low-Variance Projections for Robust Conformance Constraint Discovery in High-Dimensional Systems",
  context: "Internship project · IIT Guwahati",
  summary:
    "I reproduced a method for spotting unusual records in a dataset. It looks for combinations of values that usually stay nearly constant, then flags records that break those patterns.",
  codeUrl: "https://github.com/AnimeshBasak-14/ConformanceConstraintsReproducibility",
};
