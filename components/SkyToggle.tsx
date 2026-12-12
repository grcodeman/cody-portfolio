"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

const KEY = "sky-paused";

// Read by the LightSky and Starfield draw loops every frame.
export const isSkyPaused = () => document.documentElement.dataset.sky === "paused";

function apply(paused: boolean) {
  if (paused) document.documentElement.dataset.sky = "paused";
  else delete document.documentElement.dataset.sky;
}

// WCAG 2.2.2: motion that starts by itself and keeps going needs an off switch on the page.
// Hidden for prefers-reduced-motion visitors, whose sky is already still.
export default function SkyToggle() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY) === "1";
      apply(saved);
      setPaused(saved);
    } catch {
      // storage blocked - the toggle still works, it just isn't remembered
    }
  }, []);

  const toggle = () => {
    const next = !paused;
    apply(next);
    setPaused(next);
    try {
      localStorage.setItem(KEY, next ? "1" : "0");
    } catch {}
  };

  const Icon = paused ? Play : Pause;
  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex min-h-6 items-center gap-1.5 transition-colors hover:text-black motion-reduce:hidden dark:hover:text-white"
    >
      <Icon className="size-3" aria-hidden="true" />
      {paused ? "Play background" : "Pause background"}
    </button>
  );
}
