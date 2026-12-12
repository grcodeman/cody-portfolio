"use client";

import { useState } from "react";
import Header from "@/components/Header";
import ProjectFilter from "@/components/ProjectFilter";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal from "@/components/ProjectModal";
import ProjectsJsonLd from "@/components/ProjectsJsonLd";
import { projects, type Category, type Project } from "@/lib/projects";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(activeCategory));

  return (
    <div className="text-black dark:text-white transition-colors duration-300">
      <ProjectsJsonLd projects={projects} />
      <div className="mx-auto max-w-xl px-4 py-10 sm:py-20">
        <Header />

        <main id="main">
          <section className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tight">Projects</h1>
              <p className="text-gray-600 dark:text-gray-400">
                Stuff I&apos;ve built, for work and for fun.
              </p>
            </div>

            <div className="space-y-3">
              <ProjectFilter
                active={activeCategory}
                onChange={(cat) => setActiveCategory(cat)}
              />
              <p role="status" className="text-sm text-gray-600 tabular-nums dark:text-gray-400">
                {filtered.length} {filtered.length === 1 ? "project" : "projects"}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:relative md:left-1/2 md:-translate-x-1/2 md:w-[min(56rem,calc(100vw-3rem))]">
              {filtered.map((project, i) => (
                <ProjectCard
                  key={project.slug}
                  as="h2"
                  project={project}
                  priority={i === 0}
                  onClick={() => setSelectedProject(project)}
                />
              ))}
            </div>

          </section>
        </main>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
