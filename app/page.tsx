import { CopyEmail } from "@/components/CopyEmail";
import { Footer, ProjectEntry, Section, SmartLink, WorkEntry } from "@/components/Parts";
import { impact, more, projects, site, skills, work } from "@/lib/data";

export default function Home() {
  return (
    <main className="mx-auto max-w-[680px] px-6 pb-16 pt-16 sm:pt-24">
      <header>
        <h1 className="text-[1.7rem] font-semibold tracking-tight">{site.name}</h1>
        <p className="mt-1 text-muted">Full-stack and backend developer in New Delhi</p>
        <p className="mt-7 text-[1.075rem] leading-relaxed">
          I build backend systems and the products on top of them, and I measure what they change. At 360 Digital
          Transformation I built the company&apos;s RAG chatbot on the Claude API, the CRM the sales team works from,
          and the lead and WhatsApp pipelines behind them. On my own I built{" "}
          <SmartLink href="/projects/bahi/">Bahi</SmartLink>, an offline-first billing, stock and GST app for
          wholesalers, from first idea to a product ready to sell.
        </p>
        <p className="mt-4 text-[1.075rem] leading-relaxed">
          My stack is Node.js, TypeScript, Python (FastAPI), PostgreSQL, React and Docker, deployed on AWS, Google
          Cloud and Vercel. What I ship comes with tests against a real database, Docker Compose, CI and, for the
          backends, a load test.
        </p>
        <p className="mt-4 text-muted">Looking for full-stack and backend roles. I can join immediately.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={site.resume}
            download
            className="inline-flex h-9 items-center gap-2 rounded-md bg-fg px-3.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
          >
            Download resume
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M8 2v9m0 0L4.5 7.5M8 11l3.5-3.5M3 14h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <CopyEmail email={site.email} />
          <span className="flex gap-4 pl-1 text-sm">
            <SmartLink href={site.github}>GitHub</SmartLink>
            <SmartLink href={site.linkedin}>LinkedIn</SmartLink>
          </span>
        </div>
      </header>

      <Section id="impact" title="Impact in numbers">
        <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {impact.map((m) => (
            <div key={m.figure + m.where} className="border-t border-line pt-4">
              <dt className="text-xl font-semibold tracking-tight">{m.figure}</dt>
              <dd className="mt-1.5 text-[0.95rem] leading-snug">{m.label}</dd>
              <dd className="mt-1 text-xs text-faint">{m.where}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="work" title="Work">
        <div className="space-y-12">
          {work.map((job) => (
            <WorkEntry key={job.company} job={job} />
          ))}
        </div>
      </Section>

      <Section id="projects" title="Selected projects">
        {projects.map((p, i) => (
          <ProjectEntry key={p.slug} project={p} first={i === 0} />
        ))}
      </Section>

      <Section id="more" title="More on GitHub">
        <ul className="space-y-5">
          {more.map((m) => (
            <li key={m.href}>
              <SmartLink href={m.href}>{m.name}</SmartLink>
              <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{m.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="skills" title="What I work with">
        <dl className="space-y-3 text-[0.95rem]">
          {skills.map(([k, v]) => (
            <div key={k} className="grid gap-x-8 sm:grid-cols-[120px_1fr]">
              <dt className="font-medium">{k}</dt>
              <dd className="leading-relaxed text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="education" title="Education">
        <div className="grid gap-x-8 gap-y-1 sm:grid-cols-[120px_1fr]">
          <p className="pt-0.5 font-mono text-xs leading-6 text-faint">2022 – 2026</p>
          <div>
            <h3 className="font-medium">B.Tech in Computer Science (AI/ML)</h3>
            <p className="text-muted">Shri Vishwakarma Skill University, CGPA 7.50</p>
            <ul className="mt-3 list-disc space-y-2 pl-4 text-[0.95rem] leading-relaxed text-muted marker:text-faint">
              <li>State runner-up, All India Skill Level Competition (Cyber Security).</li>
              <li>Head of the SVSU Tech Club; organised Projects Mela, a university-wide project showcase judged by an industry panel.</li>
            </ul>
          </div>
        </div>
      </Section>

      <Footer />
    </main>
  );
}
