import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Job, Project } from "@/lib/data";
import { site } from "@/lib/data";

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 pt-24 first:pt-0 lg:scroll-mt-24">
      <h2
        id={`${id}-title`}
        className="sticky top-0 z-20 -mx-6 mb-8 bg-bg/80 px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-fg backdrop-blur lg:static lg:mx-0 lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none"
      >
        <span className="text-accent">/</span> {title}
      </h2>
      <div className="reveal">{children}</div>
    </section>
  );
}

export function SmartLink({ href, children, className = "link" }: { href: string; children: ReactNode; className?: string }) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" className={className}>
      <path d="M5 11 11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Pills({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {items.map((t) => (
        <li key={t} className="pill">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function WorkEntry({ job }: { job: Job }) {
  return (
    <article className="card group grid gap-4 p-6 sm:grid-cols-[110px_1fr] sm:gap-6">
      <p className="pt-1 font-mono text-[0.7rem] uppercase tracking-wider text-faint">{job.dates}</p>
      <div>
        <h3 className="font-semibold leading-snug">
          {job.role} <span className="text-accent">·</span> <span className="text-muted">{job.company}</span>
        </h3>
        {job.note ? <p className="mt-0.5 text-sm text-faint">{job.note}</p> : null}
        <ul className="mt-4 space-y-2.5 text-[0.92rem] leading-relaxed text-muted">
          {job.points.map((p) => (
            <li key={p} className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent/60">
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <Pills items={job.tags} />
        </div>
      </div>
    </article>
  );
}

export function ProjectEntry({ project, index }: { project: Project; index: number }) {
  const main = project.links[0];
  return (
    <article className="card group overflow-hidden">
      <div className="relative overflow-hidden border-b border-line bg-soft">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes="(min-width: 1024px) 640px, 100vw"
          className="h-auto max-h-[360px] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <span className="absolute right-4 top-4 rounded-full border border-white/10 bg-bg/70 px-2.5 py-1 font-mono text-[0.7rem] text-fg backdrop-blur">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold leading-snug">
          <SmartLink href={main.href} className="inline-flex items-baseline gap-1.5 transition-colors hover:text-accent">
            {project.name}
            <Arrow className="translate-y-px transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </SmartLink>
        </h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{project.summary}</p>
        {project.results ? (
          <>
            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {project.results.map((m) => (
                <div key={m.figure} className="rounded-xl border border-line bg-bg/60 p-3">
                  <dt className="gradient-text text-lg font-bold tracking-tight">{m.figure}</dt>
                  <dd className="mt-1 text-xs leading-snug text-muted">{m.label}</dd>
                </div>
              ))}
            </dl>
            {project.resultsNote ? <p className="mt-2.5 text-xs text-faint">{project.resultsNote}</p> : null}
          </>
        ) : null}
        <ul className="mt-5 space-y-2.5 text-[0.9rem] leading-relaxed text-muted">
          {project.points.map((p) => (
            <li key={p} className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent-2/70">
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Pills items={project.stack.split(", ")} />
        </div>
        <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
          {project.links.map((l) => (
            <SmartLink key={l.href} href={l.href} className="inline-flex items-center gap-1 text-fg transition-colors hover:text-accent">
              {l.label}
              <Arrow />
            </SmartLink>
          ))}
        </p>
      </div>
    </article>
  );
}

export function Footer() {
  return (
    <footer className="mt-28 border-t border-line pt-8 text-sm text-muted">
      <p>
        The quickest way to reach me is email:{" "}
        <a className="link" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        .
      </p>
      <p className="mt-2 text-faint">Designed and built by Kartik Kuhar with Next.js and Tailwind CSS.</p>
    </footer>
  );
}
