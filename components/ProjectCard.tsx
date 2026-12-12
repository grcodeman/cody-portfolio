"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import ActiveBadge from "@/components/ActiveBadge";
import type { Project } from "@/lib/projects";

const MAX_TILT = 7; // degrees at the card's edge

const MAX_TECH = 3;
const TECH_CHAR_BUDGET = 24; // at 12px, what fits one row of the narrowest card

// Pick whole tech labels that fit one line; the rest collapse into "+N".
// Budgeting by length beats flex-shrink, which ellipsises every pill at once.
function visibleTech(tech: string[]) {
  const shown: string[] = [];
  let budget = TECH_CHAR_BUDGET;
  for (const t of tech.slice(0, MAX_TECH)) {
    if (t.length > budget && shown.length > 0) break;
    shown.push(t);
    budget -= t.length + 3;
  }
  return shown;
}

export default function ProjectCard({
  project,
  onClick,
  priority = false,
  as: Heading = "h3",
}: {
  project: Project;
  onClick?: () => void;
  priority?: boolean;
  /** h3 under a section heading, h2 where the cards sit directly under the page's h1 */
  as?: "h2" | "h3";
}) {
  const headingId = `project-${project.slug}-title`;
  const awardId = `project-${project.slug}-award`;
  const activeId = `project-${project.slug}-active`;
  const shownTech = visibleTech(project.tech);
  const extraTech = project.tech.length - shownTech.length;
  const tiltRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  // On close the modal's copy unmounts, so framer flies *this* node back down.
  // It has to escape the card's clip box and the neighbouring cards while it does.
  const [flying, setFlying] = useState(false);

  // Written straight to the node: a state update per mousemove would re-render
  // every card in the grid.
  const handleTilt = (e: React.MouseEvent) => {
    const el = tiltRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(800px) rotateX(${(-py * MAX_TILT).toFixed(2)}deg) rotateY(${(px * MAX_TILT).toFixed(2)}deg) scale(1.02)`;
  };

  const resetTilt = () => {
    if (tiltRef.current) tiltRef.current.style.transform = "";
  };

  // A plain click or Enter opens the modal; cmd/ctrl/shift-click still opens the page.
  const openModal = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onClick || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    e.currentTarget.focus({ preventScroll: true }); // Safari doesn't focus clicked links; the modal returns focus here
    resetTilt();
    onClick();
  };

  return (
    <article
      ref={tiltRef}
      className={`relative block h-full [transform-style:preserve-3d] transition-transform duration-300 ease-out ${flying ? "z-30" : ""}`}
      // a tilt transform under the flying thumb would skew what framer measures
      onMouseMove={flying ? undefined : handleTilt}
      onMouseLeave={resetTilt}
      aria-labelledby={[headingId, project.active && activeId, project.award && awardId].filter(Boolean).join(" ")}
    >
      {/* no overflow-hidden here: it would clip the thumbnail's flight back from the modal.
          The thumbnail rounds its own top corners instead. */}
      <Card className="group h-full gap-0 py-0 bg-gray-50 dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 transition-colors duration-300 hover:border-blue-600/60 dark:hover:border-blue-400/60">
        {/* every screenshot is exported at 940x788, so matching that ratio crops nothing */}
        <motion.div
          layoutId={reduceMotion ? undefined : `project-thumb-${project.slug}`}
          onLayoutAnimationStart={() => setFlying(true)}
          onLayoutAnimationComplete={() => setFlying(false)}
          className="relative aspect-[940/788] w-full overflow-hidden rounded-t-xl bg-gray-100 dark:bg-zinc-950"
        >
          <Image
            src={project.images[0]}
            alt=""
            fill
            priority={priority}
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
          />
          {/* bottom-left: the top-left corner is where most screenshots carry their logo */}
          {project.active && <ActiveBadge id={activeId} onImage className="absolute bottom-2 left-2" />}
          {project.award && (
            <p
              id={awardId}
              className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full bg-yellow-400 px-2 py-0.5 text-xs font-semibold text-black shadow-sm"
            >
              <Trophy className="size-3" aria-hidden="true" />
              <span className="sr-only">Award: </span>
              {project.award}
            </p>
          )}
        </motion.div>

        <CardContent className="flex flex-1 flex-col gap-2 p-4">
          <Heading id={headingId} className="font-medium leading-snug">
            {/* stretched over the whole card, so the card is one link */}
            <Link
              href={`/projects/${project.slug}`}
              onClick={openModal}
              className="outline-none! after:absolute after:inset-0 after:z-10 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-blue-600"
            >
              {project.title}
            </Link>
          </Heading>
          <p className="line-clamp-3 text-sm text-gray-600 dark:text-gray-400">
            {project.description}
          </p>
          {/* budgeted above to fit one row; it wraps rather than clips if text is enlarged */}
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-1">
            {shownTech.map((tech) => (
              <li key={tech} className="pill shrink-0">
                {tech}
              </li>
            ))}
            {extraTech > 0 && (
              <li className="shrink-0 py-0.5 text-xs leading-5 whitespace-nowrap text-gray-600 dark:text-gray-400">
                +{extraTech}
                <span className="sr-only"> more</span>
              </li>
            )}
          </ul>
        </CardContent>

      </Card>
    </article>
  );
}
