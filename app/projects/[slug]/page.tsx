import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover, Footer, Points, ResultGrid, SmartLink, splitName } from "@/components/Parts";
import { projects } from "@/lib/data";

export const dynamicParams = false;

// Bahi has its own, longer case study in app/projects/bahi.
export function generateStaticParams() {
  return projects.filter((p) => p.slug !== "bahi").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.summary.slice(0, 155), alternates: { canonical: `/projects/${slug}/` } } : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const at = projects.findIndex((x) => x.slug === slug);
  if (at < 0) notFound();
  const p = projects[at];
  const next = projects[(at + 1) % projects.length];
  const [title, tagline] = splitName(p.name);
  return (
    <main className="mx-auto max-w-[1120px] px-5 pb-16 pt-6 sm:px-8">
      <p className="text-sm">
        <Link href="/" className="link">
          Kartik Kuhar
        </Link>
      </p>
      <Cover image={p.image} />
      <div className="mt-10 grid gap-x-12 gap-y-6 lg:grid-cols-12">
        <header className="lg:col-span-5">
          <h1 className="text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">{title}</h1>
          {tagline ? <p className="mt-3 text-lg text-muted">{tagline}</p> : null}
        </header>
        <div className="lg:col-span-7">
          <p className="text-[1.075rem] leading-relaxed">{p.summary}</p>
          <p className="mt-5 font-mono text-xs leading-5 text-faint">{p.stack}</p>
          {p.links.length ? (
            <p className="mt-5 flex flex-wrap gap-6 text-sm font-medium">
              {p.links.map((l) => (
                <SmartLink key={l.href} href={l.href}>
                  {l.label === "Code" ? "Code on GitHub" : l.label}
                </SmartLink>
              ))}
            </p>
          ) : null}
        </div>
      </div>
      {p.results ? (
        <div className="mt-12">
          <ResultGrid items={p.results} size="lg" columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" />
          {p.resultsNote ? <p className="mt-3 text-sm text-faint">{p.resultsNote}</p> : null}
        </div>
      ) : null}
      <h2 className="mt-14 text-2xl font-semibold tracking-tight">How it is built</h2>
      <Points items={p.points} className="mt-6 grid gap-x-14 gap-y-4 lg:grid-cols-2" />
      <p className="mt-14 border-t border-line pt-6 text-sm text-muted">
        Next folder:{" "}
        <a className="link" href={`/projects/${next.slug}/`}>
          {next.folder.name}
        </a>
      </p>
      <Footer />
    </main>
  );
}
