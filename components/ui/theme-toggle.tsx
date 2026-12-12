"use client";

import { useTheme } from "next-themes";
import { Button } from "./button";
import { FaMoon, FaSun } from "react-icons/fa";

export default function ThemeToggle() {
    // resolvedTheme, not theme: on a first visit theme is "system", so comparing it
    // to "light" made the first click a no-op for anyone on a light OS
    const {resolvedTheme, setTheme} = useTheme();

    return (
        <Button variant="ghost" size="icon"
        className="size-11 rounded-full"
        aria-label="Toggle theme"
        onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
        >
            <FaSun className="absolute h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" aria-hidden="true"></FaSun>
            <FaMoon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" aria-hidden="true"></FaMoon>

        </Button>
    )
}