import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Job, Project } from "@/lib/data";
import { site } from "@/lib/data";

export function Section({ id, title, lead, children }: { id: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-14 border-t border-line py-16 sm:py-20">
      <div className="mb-10 max-w-2xl">
        <h2 id={`${id}-title`} className="text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
          {title}
        </h2>
        {lead ? <p className="mt-3 leading-relaxed text-muted">{lead}</p> : null}
      </div>
      {children}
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

// A result such as "12% → 75%": the old value is dimmed so the new one reads first.
export function Figure({ value }: { value: string }) {
  const parts = value.split(" → ");
  if (parts.length !== 2) return <>{value}</>;
  return (
    <>
      <span className="text-faint">{parts[0]}</span>
      <span aria-hidden="true" className="px-[0.3em] text-faint">
        →
      </span>
      <span className="sr-only"> to </span>
      {parts[1]}
    </>
  );
}

// Numbers in a ruled grid: the cells share hairlines instead of sitting in separate boxes.
export function ResultGrid({
  items,
  size = "sm",
  columns,
}: {
  items: { figure: string; label: string; where?: string }[];
  size?: "sm" | "lg";
  columns: string;
}) {
  return (
    <dl className={`grid border-l border-t border-line ${columns}`}>
      {items.map((m) => (
        <div key={m.figure + m.label} className={`border-b border-r border-line ${size === "lg" ? "p-5 sm:p-7" : "p-4 sm:p-5"}`}>
          <dt
            className={`font-semibold tracking-tight tabular-nums text-fg ${size === "lg" ? "text-[1.75rem] leading-9 sm:text-[2rem]" : "text-xl"}`}
          >
            <Figure value={m.figure} />
          </dt>
          <dd className={`leading-snug text-muted ${size === "lg" ? "mt-3 text-[0.95rem]" : "mt-1.5 text-sm"}`}>{m.label}</dd>
          {m.where ? <dd className="mt-3 font-mono text-xs text-faint">{m.where}</dd> : null}
        </div>
      ))}
    </dl>
  );
}

function Chevron() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="12" height="12" fill="none" className="transition-transform group-open:rotate-90">
      <path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const summaryClass =
  "inline-flex cursor-pointer list-none items-center gap-2 rounded-md border border-line px-3 py-1.5 text-sm font-medium text-fg transition-colors hover:border-faint";

export function Points({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`list-disc pl-5 text-[0.94rem] leading-relaxed text-muted marker:text-faint ${className}`}>
      {items.map((p) => (
        <li key={p} className="pl-1">
          {p}
        </li>
      ))}
    </ul>
  );
}

// The picture at the top of a project page. The folder's front photo grows into it.
export function Cover({ image }: { image: Project["image"] }) {
  return (
    <figure className="cover mt-6 overflow-hidden rounded-2xl border border-line bg-soft">
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} priority className="h-auto max-h-[72vh] w-full object-cover object-top" />
    </figure>
  );
}

// "Sales Desk: the CRM a sales team works from" becomes a short title and a line under it.
export function splitName(name: string): [string, string | null] {
  const at = name.indexOf(": ");
  if (at === -1) return [name, null];
  const rest = name.slice(at + 2);
  return [name.slice(0, at), rest.charAt(0).toUpperCase() + rest.slice(1)];
}

export function ProjectEntry({ project, index }: { project: Project; index: number }) {
  const [title, tagline] = splitName(project.name);
  const flip = index % 2 === 1;
  return (
    <article className="py-14 first:pt-0 last:pb-0">
      <div className="grid items-start gap-x-12 gap-y-8 lg:grid-cols-12">
        <div className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
          <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
          {tagline ? <p className="mt-1 text-[1.05rem] text-fg/85">{tagline}</p> : null}
          <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>
          <p className="mt-5 font-mono text-xs leading-5 text-faint">{project.stack}</p>
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            <a href={`/projects/${project.slug}/`} className="link">
              {title}: how it is built
            </a>
            {project.links.filter((l) => l.label === "Code").map((l) => (
              <SmartLink key={l.href} href={l.href}>
                {l.label === "Code" ? "Code on GitHub" : l.label}
              </SmartLink>
            ))}
          </p>
        </div>
        <figure className={`overflow-hidden rounded-xl border border-line bg-soft lg:col-span-7 ${flip ? "lg:order-1" : ""}`}>
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            sizes="(min-width: 1024px) 620px, 100vw"
            className="h-auto w-full"
          />
        </figure>
      </div>

      {project.results ? (
        <div className="mt-9">
          <ResultGrid items={project.results} columns="grid-cols-2 lg:grid-cols-4" />
          {project.resultsNote ? <p className="mt-3 text-sm text-faint">{project.resultsNote}</p> : null}
        </div>
      ) : null}

    </article>
  );
}

export function WorkEntry({ job }: { job: Job }) {
  const first = job.points.slice(0, 4);
  const rest = job.points.slice(4);
  return (
    <article className="grid gap-x-12 gap-y-4 border-t border-line py-10 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-[200px_1fr]">
      <div>
        <p className="font-mono text-sm text-muted">{job.dates}</p>
        {job.note ? <p className="mt-1 text-sm text-faint">{job.note}</p> : null}
      </div>
      <div>
        <h3 className="text-xl font-semibold tracking-tight">{job.role}</h3>
        <p className="mt-0.5 text-muted">{job.company}</p>
        <Points items={first} className="mt-5 max-w-3xl space-y-2.5" />
        {rest.length ? (
          <details className="group mt-5">
            <summary className={summaryClass}>
              <Chevron />
              {rest.length} more
            </summary>
            <Points items={rest} className="mt-5 max-w-3xl space-y-2.5" />
          </details>
        ) : null}
        <p className="mt-6 font-mono text-xs leading-5 text-faint">{job.tags.join(", ")}</p>
      </div>
    </article>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line pt-8 text-sm text-muted">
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
