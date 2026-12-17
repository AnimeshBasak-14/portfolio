export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  /** ISO month, for structured data. */
  published: string;
  readTime: string;
  tags: string[];
  excerpt: string;
  canonicalUrl: string;
  highlights: { label: string; value: string }[];
  content: {
    intro: string;
    sections: {
      heading: string;
      body: string[];
      codeSnippet?: string;
      callout?: {
        type: "quote" | "alert" | "insight";
        text: string;
      };
    }[];
    conclusion: string;
    makerQuestion: string;
  };
}

export const articlesData: Article[] = [
  {
    slug: "documentforge-client-side-wasm-pdf-engine",
    title: "The World Didn’t Need Another PDF Tool. Here’s Why I Built One Anyway.",
    subtitle:
      "How DocumentForge edits PDFs inside the browser, keeps working offline, and gets Indic scripts right.",
    date: "November 2026",
    published: "2026-11",
    readTime: "5 minute read",
    tags: [
      "WebAssembly",
      "Cybersecurity",
      "Client-Side Engineering",
      "Indic Typography",
      "Cloudflare Pages",
      "Local-First Software",
    ],
    excerpt:
      "Building a document tool in 2026 sounds crazy until you examine what top SEO utilities actually do: uploading confidential tax returns to cloud S3 buckets, paywalling page deletes, and breaking into '????' on Devanagari and Bengali. Here's how WebAssembly and native browser layout engines solved all three.",
    canonicalUrl: "https://documentforge.in/",
    highlights: [
      { label: "Uploaded to a server", value: "Nothing" },
      { label: "Runs in", value: "Your browser" },
      { label: "Indic scripts and ₹", value: "Supported" },
      { label: "Price", value: "Free" },
    ],
    content: {
      intro:
        "Let’s be honest: building a PDF converter in 2026 feels a lot like opening another coffee shop on an already crowded street. The space is saturated, commoditized, and dominated by venture-backed SaaS giants ranking on page one of Google for high-intent SEO keywords. So why spend weeks architecting and deploying DocumentForge (https://documentforge.in)? Because the moment you look beneath the hood of almost every 'free' online PDF utility, you uncover three unacceptable engineering and business compromises that modern web capabilities have made entirely obsolete.",
      sections: [
        {
          heading: "1. The Uncomfortable Truth About Cloud Document Utilities",
          body: [
            "Think about the last time you merged, compressed, or rotated a PDF. Chances are, the file wasn't a generic brochure—it was a personal income tax return, a scanned passport, a confidential employment contract, or a bank statement detailing your life savings.",
            "And chances are, you dragged that file into a random top-ranked web utility that immediately uploaded it over the public internet to an uninspected AWS S3 bucket or GCP Cloud Storage bucket on a remote backend server.",
            "Almost every incumbent document service follows this exact playbook:",
            "• They upload your most sensitive financial and legal records to remote cloud servers you do not control.",
            "• They gate the most basic operations—like deleting page 4 or compressing a file below 200 KB—behind aggressive $15/month subscription paywalls.",
            "• And if your document contains non-Latin scripts (Hindi, Bengali, Tamil) or regional currency symbols like ₹ (Indian Rupee), their legacy backend engines choke and output unreadable strings of '??????'.",
          ],
          callout: {
            type: "alert",
            text: "With modern browser APIs, WebAssembly compilation targets, and client-side processing, there is no technical reason for your private documents to ever touch an external cloud server.",
          },
        },
        {
          heading: "2. The Privacy Reality-Check: Local-First Architecture",
          body: [
            "I built DocumentForge (https://documentforge.in) as an uncompromising experiment in 100% offline-capable, client-side document processing.",
            "Instead of maintaining containerized Python or Java microservices running PyPDF2, pdf-lib, or iText on AWS EC2, DocumentForge runs QPDF, a mature C++ PDF engine, compiled to WebAssembly (WASM).",
            "When you drag a 50 MB PDF into DocumentForge, the file is read into your browser tab's memory as a typed ArrayBuffer via the HTML5 File API. Decryption, linearization, object stream rewriting, compression, and page manipulation occur strictly within the client's local WebAssembly memory sandbox.",
            "The web application itself is hosted on Cloudflare Pages static edge network. Because it only serves static JS, CSS, and WASM files, there is no document-processing server to pay for, or to breach.",
          ],
          callout: {
            type: "insight",
            text: "You can load DocumentForge, turn off your Wi-Fi, and keep merging, splitting, and encrypting documents.",
          },
        },
        {
          heading: "3. The Complex-Script Hurdle: Why 90% of Converters Break on Indic Languages",
          body: [
            "While privacy was the initial catalyst, the real technical mountain emerged when handling multi-lingual documents from the Global South—a demographic representing over 1.5 billion people.",
            "If you attempt to convert an Office or Word document containing Devanagari (Hindi, Marathi), Bengali, or even the standard Indian Rupee symbol (₹) using conventional open-source PDF engines like ReportLab, pdf-lib, or basic headless converters, the output is almost guaranteed to be ruined.",
            "You either get literal '?????' replacement glyphs or broken, detached conjuncts where half-letters and vowel matras detach from their base consonants. This occurs because traditional PDF generators lack complex-script text shaping engines (such as HarfBuzz, ICU, or Blink layout pipelines).",
            "The conventional industry solution is throwing heavy Python backends with bulky Pango/Cairo binaries at the problem—ballooning server RAM, CPU spikes, and cloud hosting bills. For DocumentForge, that was unacceptable.",
            "Instead, we innovated by offloading text layout and complex glyph shaping directly to the browser's native DOM rendering engine via high-resolution offscreen canvas pipelines coupled with WASM vector serialization. The browser's native HarfBuzz and font rasterizer already knows how to render Devanagari, Bengali, and currency symbols flawlessly. By using that layout engine, documents come out with the conjuncts and matras intact.",
          ],
          codeSnippet: `// DocumentForge Client-Side Architecture Pipeline
1. [User Document] ──> HTML5 FileReader (Local Uint8Array Buffer)
2. [WASM Sandbox]  ──> QPDF C++ compiled to WebAssembly (AES-256)
3. [Text Shaping]  ──> Browser Native Layout Engine (HarfBuzz / DOM Pipeline)
4. [Output File]   ──> Local Blob Download (nothing uploaded)`,
        },
        {
          heading: "4. Why Hasn’t Local-First Become the Industry Standard?",
          body: [
            "The fact that DocumentForge can process hundreds of pages locally inside a mobile or desktop browser tab raises a fundamental question: Why haven't the venture-backed document SaaS incumbents built this?",
            "The answer isn't technical feasibility—it's business incentives.",
            "Uploading user documents to centralized servers gives SaaS businesses data leverage, vendor lock-in, and an excuse to charge high recurring monthly subscription fees for commodity compute. When your files live on their servers, you are locked into their ecosystem.",
            "Local-first document utilities dismantle this model entirely. Users get instantaneous processing without upload wait times, total privacy without trust requirements, and zero risk of corporate data breaches.",
          ],
          callout: {
            type: "quote",
            text: "Software that respects user privacy shouldn't just promise good behavior in a privacy policy—it should be architecturally incapable of violating that privacy in the first place.",
          },
        },
      ],
      conclusion:
        "DocumentForge is live and completely free to use at https://documentforge.in. Whether you need to merge sensitive contracts, compress court documents, or convert multi-lingual spreadsheets containing Indic typography, you can now do so knowing your data never leaves your device.",
      makerQuestion:
        "To fellow developers, security engineers, and makers: Have you ever tackled a supposedly 'boring' or crowded software space just to build the clean, local-first, no-BS version of it? How did you solve complex client-side rendering bottlenecks without ballooning cloud overhead?",
    },
  },
];


export const getArticle = (slug: string) => articlesData.find((article) => article.slug === slug);
