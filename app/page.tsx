"use client"

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin /*, FaTwitter, FaYoutube */ } from "react-icons/fa";
import Header from "../components/Header";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal from "@/components/ProjectModal";
import ProjectsJsonLd from "@/components/ProjectsJsonLd";
import { projects, Project } from "@/lib/projects";

const LANDING_PROJECTS = projects.slice(0, 6);

const WMU_LOGO = <Image src="/companies/wmu.svg" alt="" width={40} height={40} className="h-full w-full object-contain" />;

// One job or degree. The organisation's name is the link; the logo is decoration.
function Entry({ logo, dates, title, org, href, children }: {
  logo: React.ReactNode;
  dates: string;
  title: string;
  org: string;
  href: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center">{logo}</div>
        <div>
          <h3 className="font-medium">{title}</h3>
          <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block py-0.5 text-blue-700 decoration-blue-700/40 underline-offset-4 hover:underline dark:text-blue-400 dark:decoration-blue-400/40">
            {org}
          </a>
          <p className="text-sm text-gray-600 dark:text-gray-400">{dates}</p>
        </div>
      </div>
      {children && (
        <ul className="list-outside list-disc space-y-1.5 pl-4 text-sm text-gray-600 marker:text-blue-700 sm:pl-16 dark:text-gray-400 dark:marker:text-blue-400 [&_strong]:font-medium [&_strong]:text-black dark:[&_strong]:text-white">
          {children}
        </ul>
      )}
    </div>
  );
}

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  return (
    <div className="text-black dark:text-white transition-colors duration-300">
      <ProjectsJsonLd projects={LANDING_PROJECTS} />
      <div className="mx-auto max-w-xl px-4 py-10 sm:py-20">

        <Header />

        <main id="main" className="space-y-14 sm:space-y-16">

          <section className="space-y-6">
          {/* Name and Information */}
          <div className="space-y-1">
            <h1 className="text-4xl font-bold tracking-tight">Cody Thornell</h1>
            <p className="text-lg font-medium">IT and Software Developer</p>
            <p className="text-gray-600 dark:text-gray-400">MBA/CS Student in Kalamazoo, MI</p>
          </div>

          {/* Description */}
          <div className="space-y-3 text-gray-600 dark:text-gray-400">
            <p>Developer with a background in IT and a pile of side projects. My skillsets range from coding languages like <span className="text-black dark:text-white">Python, Bash, TypeScript, Dart</span> to managing systems such as <span className="text-black dark:text-white">Active Directory, Linux Servers and Oracle EBS</span>.</p>
            <p>Beyond software development and IT work, I love building side projects and am passionate about learning more about the business side of technology.</p>
          </div>

          {/* Projects and Socials */}
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/projects" className="btn-primary max-sm:w-full">
              See my projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>

            <a href="https://github.com/grcodeman" target="_blank" rel="noopener noreferrer" className="btn-secondary max-sm:flex-1">
              <FaGithub className="size-4" aria-hidden="true" />
              GitHub
            </a>

            <a href="https://www.linkedin.com/in/codythornell/" target="_blank" rel="noopener noreferrer" className="btn-secondary max-sm:flex-1">
              <FaLinkedin className="size-4" aria-hidden="true" />
              LinkedIn
            </a>

            {/* X and YouTube hidden for now
            <Link href="https://x.com/codythornell" target="_blank" aria-label="Cody Thornell on X" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
              <FaTwitter className="w-6 h-6" aria-hidden="true"></FaTwitter>
            </Link>

            <Link href="https://www.youtube.com/@codewcody" target="_blank" aria-label="Cody Thornell on YouTube" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
              <FaYoutube className="w-6 h-6" aria-hidden="true"></FaYoutube>
            </Link>

            */}
          </div>
          </section>

          {/* Electric Trident — Experience-row anatomy in the project-card shell; name link stretches over the card, email sits above it */}
          <div className="group relative rounded-xl border border-gray-200 bg-gray-50 p-5 transition-colors duration-300 hover:border-blue-600/60 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-blue-400/60">
            <div className="flex items-center gap-4">
              <Image src="/companies/electric-trident.png" alt="" aria-hidden="true" width={48} height={48} className="h-12 w-12 shrink-0 rounded-full" />
              <div className="space-y-1">
                <h2 className="font-medium">Freelance Software Engineer</h2>
                <a
                  href="https://electrictrident.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-blue-700 decoration-blue-700/40 underline-offset-4 outline-none! group-hover:underline dark:decoration-blue-400/40 after:absolute after:inset-0 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-blue-600 dark:text-blue-400">
                  Electric Trident
                </a>
              </div>
            </div>
            <p className="mt-4 text-sm text-pretty text-gray-600 sm:pl-16 dark:text-gray-400">
              Software consultancy I co-founded. We build custom web apps &amp; AI platforms for clients, and have 5 satisfied
              companies/<wbr />organizations in our portfolio. Reach out to{" "}
              <a
                href="mailto:cody@electrictrident.com"
                className="relative z-10 rounded-sm text-blue-700 underline [overflow-wrap:anywhere] decoration-blue-700/30 underline-offset-4 transition-colors hover:decoration-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-blue-400 dark:decoration-blue-400/30 dark:hover:decoration-blue-400">
                cody@electrictrident.com
              </a>{" "}
              for more information.
            </p>
          </div>

          {/* Experience Section */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>

            <div className="space-y-8">
              <Entry
                logo={WMU_LOGO}
                dates="Aug 2025 - Present"
                title="IT Graduate Manager"
                org="WMU CAE Center"
                href="https://wmich.edu/"
              >
                <li>Working under the IT Director to <strong>manage a team of 12+ students</strong> in facilitating IT operations and internal software development, overseeing the College of Engineering and Applied Sciences.</li>
                <li>Managing workflows for <strong>Image Deployment, Support Ticketing, Server Room Administration, and Software Development</strong>.</li>
                <li>Assisting in leading a campus-wide <strong>rollout of Active Directory and Group Policies across 300+ endpoints</strong>.</li>
                <li>Handling timesheets and payroll coordination, overseeing student employment and scheduling, and hiring/training new staff.</li>
              </Entry>

              <Entry
                logo={<>
                    <Image src="/companies/gentex-black.png" alt="" width={48} height={10} className="h-full w-full object-contain dark:hidden" />
                    <Image src="/companies/gentex-white.png" alt="" width={48} height={10} className="hidden h-full w-full object-contain dark:block" />
                  </>}
                dates="May 2024 - Feb 2025"
                title="IT Systems Engineering Intern/Co-op"
                org="Gentex Corporation"
                href="https://www.gentex.com/"
              >
                <li><strong>Developed scripts</strong> and <strong>Power BI reports</strong> for multiple IT teams, enhancing operational efficiency and data analysis.</li>
                <li>Trained with the Oracle DBA team, performing DBA tasks on <strong>Oracle EBS</strong> systems via <strong>Linux</strong> and web interfaces, as well as assisting with database patching and cloning.</li>
                <li>Engineered scripts and queries using <strong>Bash, SQL, PL/SQL, and Python</strong> for Linux maintenance and IT reporting needs.</li>
                <li>Handled system requests from teams across the company, which is how I got comfortable working in Oracle EBS.</li>
              </Entry>

              <Entry
                logo={WMU_LOGO}
                dates="May 2023 - Aug 2025"
                title="IT System Administrator"
                org="WMU CAE Center"
                href="https://wmich.edu/"
              >
                <li>Provided comprehensive IT support, troubleshooting and resolving issues related to computers, printers, projectors, and other tech equipment.</li>
                <li>Assisted in <strong>managing licensing servers</strong> and worked with computer imaging to ensure streamlined installations and software configurations.</li>
                <li>Utilized a <strong>ticket-based system</strong> for efficient task management, addressing both team and individual IT requirements.</li>
                <li>Developed basic scripts for <strong>system checks</strong> and actively contributed to the documentation of best practices on the company&apos;s internal wiki.</li>
              </Entry>

              <Entry
                logo={WMU_LOGO}
                dates="Oct 2024 - Jul 2025"
                title="Undergraduate Research Assistant"
                org="Western Michigan University"
                href="https://wmich.edu/"
              >
                <li>Contributed to multiple research projects on emerging technologies in collaboration with WMED School and partner institutions.</li>
                <li><strong>AR/MR Research:</strong> Developed a heart-anatomy lab prototype using augmented/mixed reality alongside WMED students and faculty.</li>
                <li><strong>AI/LLM Research:</strong> Built an SMS system via Africa&apos;s Talking to give the Ogiek community resource access, featuring preset menus and an LLM-powered RAG engine for custom queries.</li>
              </Entry>
            </div>
          </section>

          {/* Education Section */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold tracking-tight">Education</h2>

            <div className="space-y-8">
              <Entry
                logo={WMU_LOGO}
                dates="Sep 2025 - Exp May 2027"
                title="MBA Admitted"
                org="Western Michigan University"
                href="https://wmich.edu/"
              />

              <Entry
                logo={WMU_LOGO}
                dates="Aug 2022 - Apr 2025"
                title="B.S. Computer Science"
                org="Western Michigan University"
                href="https://wmich.edu/"
              />

              <Entry
                logo={<>
                    <Image src="/companies/grcc-navy.png" alt="" width={48} height={17} className="h-full w-full object-contain dark:hidden" />
                    <Image src="/companies/grcc-white.png" alt="" width={48} height={17} className="hidden h-full w-full object-contain dark:block" />
                  </>}
                dates="Sep 2020 - May 2023"
                title="A.S. Computer Science"
                org="Grand Rapids Community College"
                href="https://www.grcc.edu/"
              />
            </div>
          </section>

          {/* Projects Section */}
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:relative md:left-1/2 md:-translate-x-1/2 md:w-[min(56rem,calc(100vw-3rem))]">
              {LANDING_PROJECTS.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  onClick={() => setSelectedProject(project)}
                />
              ))}
            </div>

            <ProjectModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />

            <div className="text-center">
              <Link
                href="/projects"
                className="btn-secondary">
                View all projects
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

          </section>

        </main>

      </div>
    </div>
  );
}
