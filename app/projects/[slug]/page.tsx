import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Trophy } from "lucide-react";
import Header from "@/components/Header";
import ProjectGallery from "@/components/ProjectGallery";
import ProjectJsonLd from "@/components/ProjectJsonLd";
import ProjectShareActions from "@/components/ProjectShareActions";
import ActiveBadge from "@/components/ActiveBadge";
import { projects, type Project } from "@/lib/projects";
import { SITE_NAME } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  const url = `/projects/${project.slug}`;
  const title = `${project.title} | ${SITE_NAME}`;

  return {
    // absolute, so <title> matches the og:title and twitter:title below exactly
    title: { absolute: title },
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description: project.description,
      url,
    },
    twitter: { title, description: project.description },
  };
}

// Same-category projects first, then anything else, so every project gets three.
function relatedProjects(current: Project) {
  const rest = projects.filter((p) => p.slug !== current.slug);
  const sameCategory = rest.filter((p) =>
    p.categories.some((c) => current.categories.includes(c))
  );
  const seen = new Set(sameCategory.map((p) => p.slug));
  return [...sameCategory, ...rest.filter((p) => !seen.has(p.slug))].slice(0, 3);
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const [primaryLink, ...otherLinks] = project.links;
  const related = relatedProjects(project);

  return (
    <div className="text-black transition-colors duration-300 dark:text-white">
      <ProjectJsonLd project={project} />
      <div className="mx-auto max-w-xl px-4 py-10 sm:py-20">
        <Header />

        <main id="main">
          {/* same column as the header and footer, so every left edge lines up */}
          <div className="space-y-14 sm:space-y-16">
            <article className="space-y-8">
              {/* ---------- masthead: everything resolved before the stage ---------- */}
              <div className="space-y-5">
                {/* Its own block on its own line - a `flex` container can never
                    share a line box with the h1 below it, which is the bug that
                    made the old back link collide with the title. */}
                <nav aria-label="Breadcrumb">
                  <Link
                    href="/projects"
                    className="inline-flex min-h-9 w-fit items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white"
                  >
                    <ArrowLeft className="size-3.5" aria-hidden="true" />
                    All projects
                  </Link>
                </nav>

                <ul className="flex flex-wrap items-center gap-2">
                  {project.active && (
                    <li>
                      <ActiveBadge className="py-1" />
                    </li>
                  )}
                  {project.award && (
                    <li className="inline-flex items-center gap-1 rounded-full bg-yellow-400 px-2.5 py-1 text-xs font-semibold text-black">
                      <Trophy className="size-3.5" aria-hidden="true" />
                      <span className="sr-only">Award: </span>
                      {project.award}
                    </li>
                  )}
                  {project.categories.map((category) => (
                    <li
                      key={category}
                      className="pill py-1"
                    >
                      {category}
                    </li>
                  ))}
                </ul>

                <h1 className="text-4xl font-bold tracking-tight">
                  {project.title}
                </h1>

                <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                  {project.description}
                </p>

                {/* Always renders: the copy-link action stands in for projects
                    with no external links, so there is never an empty section. */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {primaryLink && (
                    <a
                      href={primaryLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      {primaryLink.label}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  )}
                  {otherLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      {link.label}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ))}
                  <ProjectShareActions project={project} />
                </div>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2 border-t border-gray-300/70 pt-5 dark:border-zinc-800">
                  <h2 className="text-sm font-medium">Built with</h2>
                  <ul className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="pill"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* ---------- the stage ---------- */}
              <ProjectGallery title={project.title} images={project.images} />
            </article>

            <section aria-labelledby="more-projects" className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <h2 id="more-projects" className="text-2xl font-semibold tracking-tight">
                  More projects
                </h2>
                <Link
                  href="/projects"
                  className="inline-flex min-h-9 shrink-0 items-center gap-1.5 text-sm font-medium text-blue-700 transition-colors hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  View all
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/projects/${item.slug}`}
                      className="group block h-full overflow-hidden rounded-xl border border-gray-200 bg-gray-50 transition-colors hover:border-blue-600/60 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-blue-400/60"
                    >
                      <div className="relative aspect-[940/788] w-full overflow-hidden bg-gray-100 dark:bg-zinc-950">
                        <Image
                          src={item.images[0]}
                          alt=""
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                          sizes="(max-width: 640px) 100vw, 300px"
                        />
                      </div>
                      <div className="space-y-1 p-3">
                        <h3 className="text-sm font-medium">{item.title}</h3>
                        <p className="truncate text-xs text-gray-600 dark:text-gray-400">
                          {item.tech.slice(0, 2).join(", ")}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
