"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Trophy } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import ProjectShareActions from "@/components/ProjectShareActions";
import ActiveBadge from "@/components/ActiveBadge";
import type { Project } from "@/lib/projects";

// direction: 1 = moving forward (new image enters from the right), -1 = backward
const slideVariants = {
  enter: (d: number) => ({ x: d === 0 ? "0%" : d > 0 ? "100%" : "-100%" }),
  center: { x: "0%" },
  exit: (d: number) => ({ x: d > 0 ? "-100%" : "100%" }),
};

// white focus ring with a dark edge: reads on any screenshot behind it
const ON_IMAGE_FOCUS = "focus-visible:outline-white! focus-visible:outline-offset-0! focus-visible:shadow-[0_0_0_4px_rgb(0_0_0/0.7)]";
const IMAGE_BUTTON = `absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-white transition-colors hover:bg-black/85 ${ON_IMAGE_FOCUS}`;
const QUIET_ACTION = "inline-flex min-h-9 items-center gap-1.5 text-sm text-gray-600 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  // [index, direction] - direction drives which side the next image slides in from
  const [[currentIndex, direction], setSlide] = useState<[number, number]>([0, 0]);

  // The shared-element image starts at the card's rect, outside the panel box.
  // overflow-y-auto would clip that, so scrolling is only enabled once it lands.
  const [settled, setSettled] = useState(false);

  const reduceMotion = useReducedMotion();
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setSlide([0, 0]);
    if (!project) {
      setSettled(false);
      return;
    }
    const t = setTimeout(() => setSettled(true), 450);
    return () => clearTimeout(t);
  }, [project]);

  const hasMultiple = project ? project.images.length > 1 : false;
  const count = project?.images.length ?? 0;

  const goTo = (next: number, dir: number) => setSlide([(next + count) % count, dir]);

  return (
    <Dialog open={!!project} onOpenChange={(open) => !open && onClose()}>
      {/* auto-rows-max stops the grid squashing the image row on short windows, which laid the
          screenshot over the text; data-lenis-prevent lets the panel scroll while Lenis is stopped.
          The width follows the window height so image and text fit together without cropping;
          on short wide windows (short:) the text sits beside the picture instead of under it. */}
      <DialogContent
        data-lenis-prevent
        onOpenAutoFocus={(e) => {
          // start on the dialog itself, not on "Previous image"; remember the card for the way back
          opener.current = document.activeElement as HTMLElement | null;
          e.preventDefault();
          (e.currentTarget as HTMLElement).focus();
        }}
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          opener.current?.focus({ preventScroll: true });
        }}
        className={`auto-rows-max gap-0 rounded-xl outline-none! bg-white dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 sm:max-w-[min(36rem,max(24rem,66dvh))] short:max-w-[min(58rem,calc(100%-2rem))]! short:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] max-h-[94dvh] p-0 ${settled ? "overflow-y-auto" : "overflow-visible"}`}
      >
        {project && (
          <>
            {/* layoutId matches the card thumbnail, so the modal grows out of the card */}
            <motion.div
              layoutId={reduceMotion ? undefined : `project-thumb-${project.slug}`}
              className="relative col-start-1 row-start-1 aspect-[940/788] max-h-[60dvh] w-full overflow-hidden rounded-t-xl bg-gray-100 dark:bg-zinc-950 short:max-h-none short:rounded-tr-none short:rounded-bl-xl"
              transition={{ type: "spring", stiffness: 300, damping: 34 }}
            >
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 34 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={project.images[currentIndex]}
                    alt={
                      hasMultiple
                        ? `${project.title} screenshot ${currentIndex + 1} of ${count}`
                        : `${project.title} screenshot`
                    }
                    fill
                    className="object-contain"
                    sizes="(max-width: 640px) 100vw, 576px"
                  />
                </motion.div>
              </AnimatePresence>
              {project.award && (
                <p className="absolute top-3 left-3 inline-flex items-center gap-1 bg-yellow-400 text-black text-xs font-semibold px-2 py-1 rounded-full">
                  <Trophy className="size-3.5" aria-hidden="true" />
                  <span className="sr-only">Award: </span>
                  {project.award}
                </p>
              )}
              {project.active && <ActiveBadge onImage className="absolute bottom-3 left-3 py-1" />}
              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={() => goTo(currentIndex - 1, -1)}
                    className={`${IMAGE_BUTTON} left-3`}
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="size-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(currentIndex + 1, 1)}
                    className={`${IMAGE_BUTTON} right-3`}
                    aria-label="Next image"
                  >
                    <ChevronRight className="size-5" aria-hidden="true" />
                  </button>
                  <p
                    aria-live="polite"
                    className="absolute right-3 bottom-3 rounded-full bg-black/75 px-2.5 py-0.5 text-xs font-medium text-white tabular-nums"
                  >
                    <span className="sr-only">Image </span>
                    {currentIndex + 1} / {count}
                  </p>
                </>
              )}
            </motion.div>

            <div className="col-start-1 row-start-2 space-y-3 p-5 short:col-start-2 short:row-start-1 short:self-center">
              <div className="space-y-2">
                <DialogTitle className="text-2xl leading-tight font-semibold text-black dark:text-white">
                  {project.title}
                </DialogTitle>
                <DialogDescription className="text-base text-gray-600 dark:text-gray-400">
                  {project.description}
                </DialogDescription>
              </div>

              <ul aria-label="Built with" className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <li key={t} className="pill">
                    {t}
                  </li>
                ))}
              </ul>

              {project.links.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.links.map((link, i) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={i === 0 ? "btn-primary" : "btn-secondary"}
                    >
                      {link.label}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-6 border-t border-gray-200 pt-3 dark:border-zinc-800">
                <Link href={`/projects/${project.slug}`} className={QUIET_ACTION}>
                  Project page
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <ProjectShareActions project={project} className={QUIET_ACTION} />
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
