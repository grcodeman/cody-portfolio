"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CATEGORIES, type Category } from "@/lib/projects";

interface ProjectFilterProps {
  active: Category;
  onChange: (category: Category) => void;
}

export default function ProjectFilter({ active, onChange }: ProjectFilterProps) {
  const reduceMotion = useReducedMotion();
  return (
    // sized to sit on one line in the desktop column; wraps on phones so no category is hidden
    <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-1.5">
      {CATEGORIES.map((category) => {
        const isActive = active === category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            aria-pressed={isActive}
            className={`relative min-h-9 whitespace-nowrap rounded-full px-3 text-sm font-medium transition-colors duration-200 ${
              isActive
                ? "z-10 text-white"
                : "bg-white/70 text-gray-700 hover:bg-white dark:bg-zinc-800 dark:text-gray-300 dark:hover:bg-zinc-700"
            }`}
          >
            {/* one shared element across all pills, so it slides between them */}
            {isActive && (
              <motion.span
                layoutId="filter-blob"
                className="absolute inset-0 rounded-full bg-signature"
                transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        );
      })}
    </div>
  );
}
