"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { SITE_URL } from "@/lib/site";
import type { Project } from "@/lib/projects";

export default function ProjectShareActions({
  project,
  className = "btn-secondary",
}: {
  project: Project;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${SITE_URL}/projects/${project.slug}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked (insecure origin, denied permission) - leave the label alone
    }
  };

  return (
    <button type="button" onClick={copy} className={className}>
      {copied ? (
        <Check className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
      ) : (
        <Link2 className="size-4" aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
    </button>
  );
}
