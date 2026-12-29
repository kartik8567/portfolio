// Everything on the site comes from here. Every number is from the resume, a project README or a measured run.

export const site = {
  name: "Kartik Kuhar",
  role: "Full-stack software engineer",
  location: "New Delhi, India",
  email: "kartik.kuhar.dev@gmail.com",
  github: "https://github.com/kartik8567",
  linkedin: "https://www.linkedin.com/in/kartik-kuhar",
  resume: "/Kartik_Kuhar_Resume.pdf",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://kartikkuhar.vercel.app",
  description:
    "Full-stack software engineer in New Delhi, focused on backend and AI. I build production systems in Node.js, TypeScript, Python, PostgreSQL, React and Docker: a RAG chatbot, a sales CRM, a customer pipeline and hospital software.",
};

export type Impact = { figure: string; label: string; where: string };

// The impact grid under the intro. Sources: resume, memory of the live 360DT systems, project READMEs and test runs.
export const impact: Impact[] = [
  { figure: "+51%", label: "calls logged per day by the sales team after moving onto Sales Desk (37 → 56)", where: "Sales Desk, 360DT, first week" },
  { figure: "12% → 75%", label: "of calls logged live during the shift instead of in one batch at night", where: "Sales Desk, 360DT, first week" },
  { figure: "Days → seconds", label: "content production time, doing the work of 4 full-time interns", where: "AI content pipeline, DeepThought" },
  { figure: "80%", label: "less manual data entry after automating CRM workflows", where: "CRM automation, DeepThought" },
  { figure: "80% → 100%", label: "of the chatbot's test conversations answered correctly", where: "RAG chatbot, 360DT" },
  { figure: "15%", label: "of chatbot conversations turned into sales leads with a verified phone number", where: "RAG chatbot, 360DT" },
  { figure: "7–12 s → 3 s", label: "median chatbot reply time, at about ₹0.09 a message", where: "RAG chatbot, 360DT" },
  { figure: "2.5×", label: "lead-intake throughput after fixing an index bottleneck; 0 errors under load", where: "Lead Engine" },
  { figure: "750+", label: "automated tests across my projects", where: "Every project" },
];

export type Job = {
  company: string;
  role: string;
  dates: string;
  note?: string;
  points: string[];
  tags: string[];
};

export const work: Job[] = [
  {
    company: "360 Digital Transformation",
    role: "Full-Stack Developer",
    dates: "Jul – Dec 2026",
    points: [
      "Built the company's website AI assistant from scratch: a RAG system over an LLM with 470+ pages and 5,600+ searchable chunks, BM25 retrieval, real-time streaming, and tool calls that recommend courses, fill the cart and book callbacks.",
      "Took it from 80% (35/44) to 100% (47/47) accuracy on real visitor questions and made replies up to 4x faster (median 7–12 s to about 3 s). It turned 15% of its conversations into leads with a verified phone number, at about ₹0.09 a message.",
      "Designed and built the full customer pipeline for an ed-tech brand, from first visit to paid enrolment. It connects the website, Meta ads, the AI assistant and webinars to automatic follow-ups, the sales CRM and Razorpay payments in one flow.",
      "Sales CRM (Sales Desk): ranks every lead by how likely they are to pay, so someone who reached the payment step is called before a cold enquiry. In its first week, calls logged per day rose 51% (37 → 56) and live logging grew 6x (12% → 75%).",
      "Built the payment and messaging backend on Razorpay and the WhatsApp Business Cloud API: signature-verified webhooks, duplicate-safe payment processing, and per-visitor rate limits on public APIs.",
      "Built a secure learning platform (LMS) in Next.js and PHP: one-time-code login, automatic enrolment from paid orders, signed play tokens, AES-128 encrypted HLS streaming and a watermark that traces a leaked class to the account.",
    ],
    tags: ["Node.js", "TypeScript", "PostgreSQL", "RAG", "LLMs", "Next.js", "PHP", "WhatsApp Cloud API", "Razorpay", "Docker"],
  },
  {
    company: "DeepThought CultureTech Ventures",
    role: "Software and Automation Engineer Intern",
    dates: "Jan – Jun 2026",
    note: "Remote",
    points: [
      "Built an AI content pipeline that cut production time from days to seconds and did the work of 4 full-time interns.",
      "Automated CRM workflows, cutting manual data entry by 80%.",
      "Built an internal platform with a company-wide ticketing system, so teams stopped tracking work by hand.",
      "Wrote lead-generation scrapers for about 558 DSIR-recognised SMEs, with circuit breakers and session handling, and designed a pipeline that sends a weekly competitor report.",
    ],
    tags: ["Python", "Automation", "Web scraping", "CRM workflows", "AI pipelines"],
  },
];

export type FolderColor = "blue" | "yellow" | "red";

export type Project = {
  slug: string;
  name: string;
  /** What the folder list shows: a short name, what it is, and the one result to remember. */
  folder: { name: string; kind: string; result: string; color: FolderColor; photo: string };
  summary: string;
  results?: { figure: string; label: string }[];
  resultsNote?: string;
  points: string[];
  stack: string;
  image: { src: string; alt: string; width: number; height: number };
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "sales-desk",
    folder: { name: "Sales Desk", kind: "CRM", result: "+51% calls a day", color: "blue", photo: "/images/sales-desk-sm.webp" },
    name: "Sales Desk: the CRM a sales team works from",
    summary:
      "At 360DT, one sales executive worked 800+ leads with nothing to say whom to call first. New leads waited a median of 47 hours for a first call, 52 of 75 webinar sign-ups were never called, and calls were logged in one batch at the end of the night, so the manager couldn't see what was said. I built Sales Desk to fix the day, not just the data.",
    points: [
      "A call list ranked P1 to P3 by who is most likely to pay: deadlines, source, country, past calls and website visits, with the reasons shown next to each lead and the best time to call in their time zone.",
      "One-tap outcomes (spoke, no answer, busy, not interested, enrolled), voice notes in English or Hindi, call-recording upload, and a red \"waiting\" tag on any new lead that hasn't had a call.",
      "AI-drafted WhatsApp replies, alerts when a hot lead (someone who pressed Pay, or keeps coming back) is waiting, and a report to the manager every night.",
      "Rebuilt on a production backend: the call list used to take 5–20 s to build and now loads with a p50 under 0.7 s under load. Express, PostgreSQL with migrations and idempotent saves, a separate worker, recordings on S3, 31 tests, Docker and GitHub Actions CI.",
    ],
    results: [
      { figure: "+51%", label: "calls logged per day (37 → 56)" },
      { figure: "12% → 75%", label: "logged live during the shift" },
      { figure: "26% → 0%", label: "bulk entries saved in one go" },
      { figure: "99%", label: "of entries carry a call outcome" },
    ],
    resultsNote: "First week on Sales Desk (16–18 Dec) against 1–8 Dec, from the CRM's own activity log.",
    stack: "Node.js, Express, PostgreSQL, AWS S3, Docker, GitHub Actions",
    image: { src: "/images/sales-desk.png", alt: "Sales Desk Today screen with the next call, call counts and recordings", width: 1440, height: 900 },
    links: [{ label: "Code", href: "https://github.com/kartik8567/sales-desk" }],
  },
  {
    slug: "ai-website-chatbot",
    folder: { name: "AI Chatbot", kind: "RAG", result: "80% → 100% right", color: "blue", photo: "/images/chatbot-sm.webp" },
    name: "AI Website Chatbot: answers from a company's own pages",
    summary:
      "The chatbot from my 360DT work, rebuilt as a standalone production service: it answers from a company's own content, cites its sources, recommends courses and hands warm leads to sales.",
    points: [
      "Hybrid retrieval: BM25 and 384-dimension bge-small embeddings in pgvector (HNSW index), merged with reciprocal rank fusion. Embeddings run locally in the container, so there are no embedding API costs.",
      "Measured, not guessed: on 50 visitor-style questions, vector search puts the right passage in the prompt 100% of the time, against 92% for keywords alone. The 43-conversation chat evaluation passes 42 with a rule-based test model, and runs against the production model before every prompt change.",
      "Streaming replies, tool calling, prompt caching, rate limiting, a background worker and 79 tests against a real Postgres database.",
    ],
    stack: "Node.js, PostgreSQL, pgvector, LLM API, transformers.js, Docker",
    image: { src: "/images/chatbot.png", alt: "Chat widget recommending a course with a course card", width: 1280, height: 820 },
    links: [{ label: "Code", href: "https://github.com/kartik8567/ai-website-chatbot" }],
  },
  {
    slug: "hospital-desk",
    folder: { name: "Hospital Desk", kind: "Hospital software", result: "218 tests", color: "red", photo: "/images/hospital-desk-sm.webp" },
    name: "Hospital Desk: one system from the front desk to the pharmacy",
    summary:
      "My own product. Reception, doctors, pharmacy, lab and admin work in one system instead of paper registers. Walk-in, phone, WhatsApp and web bookings share one token queue, and the signed prescription reaches the patient and the pharmacy at once.",
    points: [
      "Fraud control: payments, stock moves and the activity log can't be edited, even in the database. Discounts need a written reason, the evening cash count flags any shortfall, and signed prescriptions can only be corrected as a new version.",
      "Patient retention: missed calls turn into WhatsApp bookings or call-back tasks, and reminders and rescheduling offers go out automatically. Built so a busy phone line doesn't cost the hospital a patient.",
      "Privacy: a separate database for each hospital, role-based access, and every opening of a medical record is logged.",
      "Keeps working: messages wait and resend if WhatsApp is down, and the desk runs its own clock if the automation server stops. 218 automated tests.",
    ],
    stack: "TypeScript, React, Node.js, PostgreSQL, Docker, n8n, WhatsApp API",
    image: { src: "/images/hospital-desk.png", alt: "Hospital Desk owner screen with patients seen, waiting time, money taken and each doctor's queue, on made-up data", width: 1440, height: 900 },
    links: [],
  },
  {
    slug: "signalmind",
    folder: { name: "SignalMind", kind: "Computer vision", result: "−68% waiting time", color: "yellow", photo: "/images/signalmind-sm.webp" },
    name: "SignalMind: smart traffic lights that read the road",
    summary:
      "My B.Tech project, rebuilt. Junctions run on fixed timers that give every road 60 seconds of green, but traffic is not even: one road is jammed in the morning, the opposite one in the evening, and all four are equal in the afternoon. SignalMind reads the queue on each road from a camera and sets every green from what it sees.",
    points: [
      "YOLOv5 counts the vehicles queued on each approach, weighted by passenger car units (a bus counts as three cars), and ignores pedestrians. OpenCV maps each lane polygon on the camera view to its road.",
      "A PyTorch CNN rates each road empty, low, medium or high from one camera crop, a cheap fallback when vehicles overlap: 94.6% accuracy on 1,200 unseen frames.",
      "The adaptive controller gives each road just enough green to clear its queue plus expected arrivals (10 to 90 s), learns arrival rates online and skips empty roads.",
      "A second-by-second junction simulator, shaped by real weekday traffic counts (UCI, 34,501 hourly records), compares it with a fixed 60 s timer and a Webster-tuned fixed plan on identical traffic. 22 tests, Docker and CI.",
    ],
    results: [
      { figure: "−68%", label: "average wait vs a fixed 60 s timer (92.7 → 30.0 s)" },
      { figure: "−46%", label: "average wait vs a Webster-tuned fixed plan" },
      { figure: "79 → 29", label: "longest queue on one road, vehicles" },
      { figure: "94.6%", label: "density CNN accuracy on unseen frames" },
    ],
    resultsNote: "Measured in simulation over 5 weekdays, not at a live junction.",
    stack: "Python, YOLOv5, PyTorch, OpenCV, Docker, GitHub Actions",
    image: { src: "/images/signalmind.png", alt: "Chart of average wait per vehicle by hour: fixed timer, tuned fixed plan and SignalMind", width: 1300, height: 546 },
    links: [{ label: "Code", href: "https://github.com/kartik8567/signalmind" }],
  },
  {
    slug: "lead-engine",
    folder: { name: "Lead Engine", kind: "Data pipeline", result: "2.5× throughput", color: "blue", photo: "/images/lead-engine-sm.webp" },
    name: "Lead Engine: one clean record for every person",
    summary:
      "Leads arrived from the website, Meta ads, the chatbot and webinars, each in its own format, and the same person often showed up more than once. Every repeat meant a second call, a second message and paid email credits spent twice. Lead Engine pulls every source into one database, works out who is who, and hands sales one clean call queue.",
    points: [
      "About half of the first 1,832 records were repeats of the same 903 people. Matching on email or the last 10 phone digits means each person is called and messaged once, and the queue rebuilds every 15 minutes.",
      "Spend protection built in: a bounced address is never emailed again, unsubscribes are checked at the moment of sending, and follow-ups have weekly caps, which keeps paid sending credits and the domain's reputation intact.",
      "Load-tested at 130 new leads a second and 287 replayed duplicates a second with 0 errors; every lead was stored exactly once. A bottleneck on one index entry was found and fixed for 2.5× the throughput and a 4× lower p99.",
    ],
    results: [
      { figure: "1,832 → 903", label: "records merged into people" },
      { figure: "15 min", label: "from any source to the call queue" },
      { figure: "2.5×", label: "throughput after the index fix" },
      { figure: "0", label: "errors in the load test" },
    ],
    stack: "Node.js, PostgreSQL, Docker",
    image: { src: "/images/lead-engine.png", alt: "Lead Engine dashboard with leads by source and day", width: 1600, height: 900 },
    links: [{ label: "Code", href: "https://github.com/kartik8567/lead-engine" }],
  },
  {
    slug: "bahi",
    folder: { name: "Bahi", kind: "Offline-first app", result: "221 s → 0.5 s", color: "blue", photo: "/images/bahi-home-sm.webp" },
    name: "Bahi: billing, stock and khata for wholesalers",
    summary:
      "My own product. Indian wholesalers run on one overloaded Excel file for bills, stock, credit and GST. Bahi replaces it with one app that bills, tracks every batch and expiry, chases payments and files GST, and keeps working with the internet switched off.",
    points: [
      "Offline-first: every bill is saved on the device first, then several counters and phones sync through a zero-dependency Node server. Stock and balances are derived from append-only records, so two counters billing offline never conflict.",
      "GST done properly: tax split checked to the paisa across 5,000 random bills, GSTR-1 workbook, and e-invoice and e-way bill files for the government portals.",
      "A stress test with 1,500 items and about 4,000 bills caught a screen taking 221 s; batching the reads brought it to 0.5 s.",
      "English and Hindi, 7 trade presets, staff PIN logins with roles and an audit log, field-sales routes, and a subscription backend with trials, an admin console and Razorpay webhooks. 113 automated tests and checks.",
    ],
    stack: "React, TypeScript, IndexedDB (Dexie), PWA, Node.js, SQLite, Vitest",
    image: { src: "/images/bahi-home.png", alt: "Bahi home screen for a pharma wholesaler: money to collect, cheques, expiring batches, sales and a 7-day chart", width: 1440, height: 900 },
    links: [
      { label: "Case study", href: "/projects/bahi/" },
      { label: "Code", href: "https://github.com/kartik8567/bahi" },
    ],
  },
];

export const more = [
  {
    name: "Lead pipeline (Python)",
    text: "Incremental ETL: cleans lead exports from four messy sources and groups them into people with union-find (2,000 rows to 1,128 people), then serves a call queue over FastAPI. Postgres, Docker, CI, 100 pytest tests.",
    href: "https://github.com/kartik8567/lead-pipeline",
  },
  {
    name: "RAG support bot (Python)",
    text: "FastAPI chatbot with hybrid retrieval: Postgres full-text and pgvector merged by rank fusion, cited answers over SSE, tool calls, and a retrieval eval on 50 labelled questions. Docker, CI, 74 pytest tests.",
    href: "https://github.com/kartik8567/rag-support-bot",
  },
  {
    name: "Content Studio",
    text: "Next.js 16 app that exports designs to PNG and PDF entirely in the browser, with a rules-based copy linter.",
    href: "https://github.com/kartik8567/content-studio",
  },
  {
    name: "SEO Schema Toolkit",
    text: "Node scripts that audit metadata and JSON-LD across landing pages and generate schema.org markup.",
    href: "https://github.com/kartik8567/seo-schema-toolkit",
  },
  {
    name: "Trader behaviour vs market sentiment",
    text: "211k Hyperliquid trades against the Bitcoin Fear and Greed index: statistical tests, clustering and two scored strategy rules.",
    href: "https://github.com/kartik8567/trader-performance-vs-market-sentiment",
  },
];

export const skills: [string, string][] = [
  ["Languages", "JavaScript, TypeScript, Python, SQL, PHP, C, C++"],
  ["Backend", "Node.js, Express, FastAPI, REST APIs, webhooks, background workers and a PostgreSQL job queue, idempotent APIs, rate limiting, structured logging (Pino)"],
  ["Generative AI", "RAG (BM25 and vector search, pgvector HNSW, reciprocal rank fusion), LLM APIs, embeddings, AI agents and tool calling, structured outputs, prompt caching, streaming (SSE), LLM evaluation, prompt engineering"],
  ["Frontend", "React, Next.js, HTML, CSS, Tailwind CSS, Progressive Web Apps"],
  ["Databases", "PostgreSQL (schema design, migrations, indexing, transactions, row locking), pgvector, SQLite, MySQL"],
  ["Cloud and DevOps", "Docker, Docker Compose, GitHub Actions CI/CD, Amazon S3 API, Google Cloud, Vercel, Nginx, Linux"],
  ["Testing", "Unit and integration testing, Vitest, node:test, Supertest, pytest, PHPUnit, load testing (autocannon)"],
  ["Security", "Webhook signature verification, secrets management, JWT/OAuth/OTP authentication, role-based access"],
  ["ML and data", "PyTorch, CNNs, YOLOv5, OpenCV, scikit-learn, TensorFlow"],
  ["Core and tools", "Data structures and algorithms, OOP, DBMS, system design, Git, Jira, Agile/Scrum, WhatsApp Business API, Meta Graph API, Razorpay"],
  ["Currently learning", "AWS (EC2, ECS, RDS, Lambda), Kubernetes, Redis caching"],
];
