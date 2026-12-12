import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="text-black transition-colors duration-300 dark:text-white">
      <div className="mx-auto max-w-xl px-4 py-10 sm:py-20">
        <Header />
        <main id="main" className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Whoops, wrong page.</h1>
          <p className="text-gray-600 dark:text-gray-400">
            This page doesn&apos;t exist or has moved.
          </p>
          <div className="flex flex-wrap gap-2 pt-4">
            <Link href="/" className="btn-primary">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back home
            </Link>
            <Link href="/projects" className="btn-secondary">
              See my projects
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
