import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Job, Project } from "@/lib/data";
import { site } from "@/lib/data";

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-20">
      <h2 id={`${id}-title`} className="mb-7 text-sm font-medium text-faint">
        {title}
      </h2>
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

export function WorkEntry({ job }: { job: Job }) {
  return (
    <div className="grid gap-x-8 gap-y-1 sm:grid-cols-[120px_1fr]">
      <p className="pt-0.5 font-mono text-xs leading-6 text-faint">{job.dates}</p>
      <div>
        <h3 className="font-medium">{job.role}</h3>
        <p className="text-muted">
          {job.company}
          {job.note ? `, ${job.note}` : ""}
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-4 text-[0.95rem] leading-relaxed text-muted marker:text-faint">
          {job.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ProjectEntry({ project, first }: { project: Project; first: boolean }) {
  const main = project.links[0];
  return (
    <article className={first ? "" : "mt-12 border-t border-line pt-12"}>
      <h3 className="text-lg font-medium">
        <SmartLink href={main.href} className="hover:underline hover:underline-offset-4">
          {project.name}
        </SmartLink>
      </h3>
      <p className="mt-2 leading-relaxed text-muted">{project.summary}</p>
      <figure className="mt-5 overflow-hidden rounded-lg border border-line bg-soft">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes="(min-width: 728px) 680px, 100vw"
          className={`h-auto w-full ${project.image.height > project.image.width * 0.8 ? "max-h-[420px] object-cover object-top" : ""}`}
        />
      </figure>
      {project.results ? (
        <>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
            {project.results.map((m) => (
              <div key={m.figure} className="border-l-2 border-accent pl-3">
                <dt className="text-lg font-semibold tracking-tight">{m.figure}</dt>
                <dd className="mt-0.5 text-sm leading-snug text-muted">{m.label}</dd>
              </div>
            ))}
          </dl>
          {project.resultsNote ? <p className="mt-3 text-xs text-faint">{project.resultsNote}</p> : null}
        </>
      ) : null}
      <ul className="mt-5 list-disc space-y-2 pl-4 text-[0.95rem] leading-relaxed text-muted marker:text-faint">
        {project.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <p className="mt-4 font-mono text-xs leading-5 text-faint">{project.stack}</p>
      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {project.links.map((l) => (
          <SmartLink key={l.href} href={l.href}>
            {l.label}
          </SmartLink>
        ))}
      </p>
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
      <p className="mt-2 text-faint">Built with Next.js and Tailwind CSS, served as a static site.</p>
    </footer>
  );
}
