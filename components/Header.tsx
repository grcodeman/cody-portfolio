"use client"

import Image from "next/image";
import pfp from "../public/pfp.png";
import ThemeToggle from "./ui/theme-toggle";
import Link from "next/link";
import { usePathname } from "next/navigation";

// aria-current is "page" on the page itself and "true" inside its section (a project page under Projects)
const NAV_LINK = "inline-flex min-h-11 items-center rounded-full px-2.5 text-sm transition-colors hover:bg-white/60 sm:px-4 sm:text-base dark:hover:bg-zinc-800 aria-[current=page]:bg-white aria-[current=page]:text-blue-700 dark:aria-[current=page]:bg-zinc-800 dark:aria-[current=page]:text-blue-400 aria-[current=true]:bg-white aria-[current=true]:text-blue-700 dark:aria-[current=true]:bg-zinc-800 dark:aria-[current=true]:text-blue-400";

export default function Header() {
  const pathname = usePathname();
  const current = (href: string) =>
    pathname === href ? "page" : href !== "/" && pathname.startsWith(href + "/") ? "true" : undefined;

  return (
    // A container measured in rem: when the photo, links and toggle (about 19rem) stop fitting,
    // whether from a narrow phone or enlarged text, the links drop to their own row.
    <header className="@container mb-10 flex flex-wrap items-center justify-between gap-y-3 sm:mb-12">
      <a href="#main" className="btn-primary sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-5">
        Skip to content
      </a>

      {/* PFP */}
      <Link
        href="/"
        aria-label="Cody Thornell - home"
        className="block size-14 shrink-0 rounded-full overflow-hidden sm:size-20"
      >
        <Image src={pfp} alt="" aria-hidden="true" width={80} height={80} priority className="size-full object-cover transition-transform duration-300 hover:scale-110" />
      </Link>

      {/* three links fit at every width, so there is no menu to open */}
      <nav aria-label="Main" className="flex flex-wrap sm:gap-1 @max-[19.25rem]:order-last @max-[19.25rem]:basis-full">
        <Link href="/" aria-current={current("/")} className={NAV_LINK}>
          Home
        </Link>
        <Link href="/projects" aria-current={current("/projects")} className={NAV_LINK}>
          Projects
        </Link>
        {/* Blog hidden until there are posts (route parked at app/_blog)
        <Link href="/blog" aria-current={current("/blog")} className={NAV_LINK}>
          Blog
        </Link>
        */}
        <Link href="/contact" aria-current={current("/contact")} className={NAV_LINK}>
          Contact
        </Link>
      </nav>

      {/* Theme Button */}
      <ThemeToggle />
    </header>
  );
}
