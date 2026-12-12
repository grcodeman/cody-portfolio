"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "./button";

export default function ThemeToggle() {
    // resolvedTheme, not theme: on a first visit theme is "system", so comparing it
    // to "light" made the first click a no-op for anyone on a light OS
    const {resolvedTheme, setTheme} = useTheme();
    // the theme is only known in the browser; render no pressed state on the server
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    const dark = resolvedTheme === "dark";

    return (
        <Button variant="ghost" size="icon"
        className="size-11 rounded-full"
        aria-label="Dark theme"
        aria-pressed={mounted ? dark : undefined}
        onClick={() => setTheme(dark ? "light" : "dark")}
        >
            <Sun className="absolute size-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" aria-hidden="true" />
            <Moon className="absolute size-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" aria-hidden="true" />
        </Button>
    )
}
