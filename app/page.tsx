import { CopyEmail } from "@/components/CopyEmail";
import { Arrow, Footer, Pills, ProjectEntry, Section, SmartLink, WorkEntry } from "@/components/Parts";
import { SideNav } from "@/components/SideNav";
import { impact, more, projects, site, skills, work } from "@/lib/data";

const nav = [
  { id: "about", label: "About" },
  { id: "impact", label: "Impact" },
  { id: "work", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "more", label: "More" },
  { id: "skills", label: "Skills" },
];

function GitHubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="22" height="22" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="mx-auto min-h-dvh max-w-[1200px] px-6 sm:px-10 lg:flex lg:gap-16 lg:px-12">
      {/* Left: who I am, sticky on large screens. */}
      <header className="fade-in pt-16 sm:pt-20 lg:sticky lg:top-0 lg:flex lg:max-h-dvh lg:w-[44%] lg:flex-col lg:justify-between lg:py-16 [@media(min-height:860px)]:lg:py-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Open to work · can join immediately
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">{site.name}</h1>
          <p className="mt-3 text-lg font-medium text-fg/90 sm:text-xl">
            Full-stack &amp; backend developer
            <span className="block gradient-text">building AI products that move numbers</span>
          </p>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">
            I ship production systems in Node.js, Python and PostgreSQL, from RAG chatbots to the CRM a sales team
            lives in, and measure what they change.
          </p>
          <p className="mt-3 font-mono text-xs text-faint">New Delhi, India</p>

          <SideNav items={nav} />
        </div>

        <div className="mt-10 lg:mt-6">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={site.resume}
              download
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-accent-2 px-4 text-sm font-semibold text-bg shadow-[0_8px_30px_-8px_rgba(94,234,212,0.5)] transition-transform hover:-translate-y-0.5"
            >
              Download resume
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M8 2v9m0 0L4.5 7.5M8 11l3.5-3.5M3 14h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <CopyEmail email={site.email} />
          </div>
          <ul className="mt-5 flex items-center gap-5 text-muted" aria-label="Social links">
            <li>
              <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition-colors hover:text-accent">
                <GitHubIcon />
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-accent">
                <LinkedInIcon />
              </a>
            </li>
          </ul>
        </div>
      </header>

      {/* Right: the evidence. */}
      <main className="pb-16 pt-20 lg:w-[56%] lg:py-16 [@media(min-height:860px)]:lg:py-24">
        <Section id="about" title="About">
          <div className="space-y-4 leading-relaxed text-muted">
            <p>
              I build backend systems and the products on top of them, and I measure what they change. At{" "}
              <span className="font-medium text-fg">360 Digital Transformation</span> I built the company&apos;s{" "}
              <span className="font-medium text-fg">LLM-powered RAG chatbot</span>, the{" "}
              <span className="font-medium text-fg">CRM the sales team works from</span>, and the lead and WhatsApp
              pipelines behind them.
            </p>
            <p>
              On my own I built <SmartLink href="/projects/bahi/">Bahi</SmartLink>, an offline-first billing, stock and
              GST app for wholesalers, from first idea to a product ready to sell.
            </p>
            <p>
              My stack is Node.js, TypeScript, Python (FastAPI), PostgreSQL, React and Docker, deployed on AWS, Google
              Cloud and Vercel. What I ship comes with tests against a real database, Docker Compose, CI and, for the
              backends, a load test.
            </p>
          </div>
        </Section>

        <Section id="impact" title="Impact in numbers">
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {impact.map((m, i) => (
              <div
                key={m.figure + m.where}
                className={`card p-5 ${i === 0 ? "sm:col-span-2 sm:flex sm:items-center sm:gap-8 sm:p-7" : ""}`}
              >
                <dt className={`gradient-text font-bold tracking-tight ${i === 0 ? "text-5xl sm:text-6xl" : "text-2xl"}`}>
                  {m.figure}
                </dt>
                <div>
                  <dd className={`leading-snug text-fg/90 ${i === 0 ? "mt-2 text-base sm:mt-0" : "mt-2 text-[0.92rem]"}`}>{m.label}</dd>
                  <dd className="mt-2 font-mono text-[0.68rem] uppercase tracking-wider text-faint">{m.where}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="work" title="Experience">
          <div className="space-y-4">
            {work.map((job) => (
              <WorkEntry key={job.company} job={job} />
            ))}
          </div>
          <p className="mt-6">
            <a href={site.resume} download className="inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-accent">
              View full resume
              <Arrow />
            </a>
          </p>
        </Section>

        <Section id="projects" title="Selected projects">
          <div className="space-y-6">
            {projects.map((p, i) => (
              <ProjectEntry key={p.slug} project={p} index={i} />
            ))}
          </div>
        </Section>

        <Section id="more" title="More on GitHub">
          <ul className="grid gap-3 sm:grid-cols-2">
            {more.map((m) => (
              <li key={m.href}>
                <a
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card group flex h-full flex-col p-5"
                >
                  <span className="inline-flex items-center gap-1.5 font-semibold text-fg transition-colors group-hover:text-accent">
                    {m.name}
                    <Arrow className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-muted">{m.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="What I work with">
          <div className="space-y-5">
            {skills.map(([k, v]) => (
              <div key={k}>
                <h3 className="mb-2.5 text-sm font-semibold text-fg">{k}</h3>
                <Pills items={splitSkills(v)} />
              </div>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education">
          <div className="card p-6">
            <p className="font-mono text-[0.7rem] uppercase tracking-wider text-faint">2022 – 2026</p>
            <h3 className="mt-2 font-semibold">B.Tech in Computer Science (AI/ML)</h3>
            <p className="text-muted">Shri Vishwakarma Skill University · CGPA 7.50</p>
            <ul className="mt-4 space-y-2 text-[0.92rem] leading-relaxed text-muted">
              <li className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent/60">
                State runner-up, All India Skill Level Competition (Cyber Security).
              </li>
              <li className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent/60">
                Head of the SVSU Tech Club; organised Projects Mela, a university-wide project showcase judged by an
                industry panel.
              </li>
            </ul>
          </div>
        </Section>

        <Footer />
      </main>
    </div>
  );
}

// Splits a skills line on top-level commas, keeping "PostgreSQL (schema design, migrations, …)" as one item.
function splitSkills(line: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let cur = "";
  for (const ch of line) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      out.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
