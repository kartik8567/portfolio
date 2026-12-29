import { CopyEmail } from "@/components/CopyEmail";
import { Folders } from "@/components/Folders";
import { ProjectEntry, ResultGrid, Section, SmartLink, WorkEntry } from "@/components/Parts";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TopNav } from "@/components/TopNav";
import { impact, more, projects, site, skills, work } from "@/lib/data";

const nav = [
  { id: "results", label: "Results" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

// The short facts beside the intro, for someone who has thirty seconds.
const glance: [string, string][] = [
  ["Latest role", `${work[0].role}, ${work[0].company}`],
  ["Before that", `${work[1].role}, DeepThought`],
  ["Education", "B.Tech in Computer Science (AI/ML), 2026"],
  ["Based in", site.location],
  ["Works in", "Node.js, TypeScript, Python, PostgreSQL, React, Docker"],
];

function DownloadIcon() {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none">
      <path d="M8 2v9m0 0L4.5 7.5M8 11l3.5-3.5M3 14h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ResumeButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={site.resume}
      download
      className={`inline-flex items-center gap-2 rounded-md bg-fg font-semibold text-bg transition-opacity hover:opacity-85 ${className}`}
    >
      Download resume
      <DownloadIcon />
    </a>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-6 px-5 sm:px-8">
          <a href="#top" className="font-semibold tracking-tight">
            {site.name}
          </a>
          <div className="flex items-center gap-5">
            <TopNav items={nav} />
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <a
                href={site.resume}
                download
                className="inline-flex h-9 items-center gap-2 rounded-md border border-line px-3.5 text-sm font-medium text-fg transition-colors hover:border-faint"
              >
                Resume
                <DownloadIcon />
              </a>
            </div>
          </div>
        </div>
      </header>

      <main id="top">
        <section aria-labelledby="intro-title" className="hero">
          <div className="pointer-events-none relative z-[550] mx-auto max-w-[1120px] px-5 pt-10 sm:px-8 sm:pt-14">
            <h1
              id="intro-title"
              className="max-w-[15ch] text-[2.35rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-[3rem]"
            >
              <span className="sr-only">{site.name}. </span>I build the software a business runs on.{" "}
              <span className="text-faint">Every project has its own folder.</span>
            </h1>
            <p className="pointer-events-auto mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium">
              <ResumeButton className="h-11 px-5" />
              <SmartLink href={site.github}>GitHub</SmartLink>
              <SmartLink href={site.linkedin}>LinkedIn</SmartLink>
            </p>
          </div>
          <Folders items={projects.map((p) => ({ slug: p.slug, ...p.folder }))} />
        </section>

        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <section aria-label="About" className="grid gap-x-16 gap-y-10 border-t border-line py-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              I&apos;m <span className="text-fg">Kartik Kuhar</span>, a full-stack software engineer focused on backend and AI. At{" "}
              <span className="text-fg">360 Digital Transformation</span> I built the company&apos;s RAG chatbot, the CRM behind a
              51% rise in calls logged per day, and the customer pipeline from first visit to paid enrolment.
            </p>
            <p className="mt-6 flex items-start gap-3 text-fg">
              <span aria-hidden="true" className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-accent" />
              Open to software engineering, backend, full-stack and AI roles, in Delhi, Bengaluru or remote. I can join immediately.
            </p>
            <div className="mt-8">
              <CopyEmail email={site.email} />
            </div>
          </div>
          <dl className="self-start border-t border-line text-[0.94rem] lg:col-span-5">
            {glance.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[104px_1fr] gap-4 border-b border-line py-3.5">
                <dt className="text-faint">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Section id="results" title="Results" lead="What changed after the work shipped. Each number names where it was measured.">
          <ResultGrid items={impact} size="lg" columns="sm:grid-cols-2 lg:grid-cols-3" />
        </Section>

        <Section
          id="projects"
          title="Projects"
          lead="What each one is for and what it changed. Open a folder to see how it is built."
        >
          <div className="divide-y divide-line">
            {projects.map((p, i) => (
              <ProjectEntry key={p.slug} project={p} index={i} />
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <div>
            {work.map((job) => (
              <WorkEntry key={job.company} job={job} />
            ))}
          </div>
          <p className="mt-10 text-sm font-medium">
            <a href={site.resume} download className="link">
              Download the full resume (PDF)
            </a>
          </p>
        </Section>

        <Section id="more" title="More on GitHub">
          <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-12">
            {more.map((m) => (
              <li key={m.href} className="border-b border-line">
                <a href={m.href} target="_blank" rel="noopener noreferrer" className="group block py-5">
                  <span className="font-semibold text-fg underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-accent">
                    {m.name}
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-muted">{m.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="border-t border-line">
            {skills.map(([k, v]) => (
              <div key={k} className="grid gap-x-12 gap-y-1 border-b border-line py-4 md:grid-cols-[200px_1fr]">
                <dt className="font-medium text-fg">{k}</dt>
                <dd className="max-w-3xl leading-relaxed text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education">
          <div className="grid gap-x-12 gap-y-4 md:grid-cols-[200px_1fr]">
            <p className="font-mono text-sm text-muted">2022 – 2026</p>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">B.Tech in Computer Science (AI/ML)</h3>
              <p className="mt-0.5 text-muted">Shri Vishwakarma Skill University, CGPA 7.50</p>
              <ul className="mt-5 max-w-3xl list-disc space-y-2.5 pl-5 text-[0.94rem] leading-relaxed text-muted marker:text-faint">
                <li className="pl-1">State runner-up, All India Skill Level Competition (Cyber Security).</li>
                <li className="pl-1">
                  Head of the SVSU Tech Club; organised Projects Mela, a university-wide project showcase judged by an
                  industry panel.
                </li>
              </ul>
            </div>
          </div>
        </Section>

        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-14 border-t border-line py-20 sm:py-28">
          <h2 id="contact-title" className="max-w-[20ch] text-4xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-5xl">
            Hiring for a backend or full‑stack role?
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Email is the quickest way to reach me. I am in New Delhi and can join immediately.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex h-11 items-center rounded-md bg-fg px-5 text-sm font-semibold text-bg transition-opacity hover:opacity-85"
            >
              Email me
            </a>
            <CopyEmail email={site.email} />
          </div>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            <a href={site.resume} download className="link">
              Resume (PDF)
            </a>
            <SmartLink href={site.github}>GitHub</SmartLink>
            <SmartLink href={site.linkedin}>LinkedIn</SmartLink>
          </p>
        </section>

        <footer className="border-t border-line py-8 text-sm text-faint">
          Designed and built by Kartik Kuhar with Next.js and Tailwind CSS.
        </footer>
        </div>
      </main>
    </>
  );
}
