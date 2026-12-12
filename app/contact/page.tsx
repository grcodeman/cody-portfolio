"use client";

import { useState } from "react";
import Header from "../../components/Header";

type Status = "idle" | "sending" | "sent" | "offline";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  // Sends in place so the visitor stays on the site. Anything Formspree won't take over
  // fetch (a captcha, for example) falls back to the form's normal POST.
  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!navigator.onLine) return setStatus("offline");
    setStatus("sending");
    const post = () => {
      setStatus("idle"); // so the button isn't stuck if they come back with the Back button
      form.submit();
    };
    try {
      const res = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new URLSearchParams(new FormData(form) as unknown as Record<string, string>),
      });
      if (!res.ok) return post();
      setStatus("sent");
    } catch {
      post();
    }
  };

  return (
    <div className="text-black dark:text-white transition-colors duration-300">
      <div className="mx-auto max-w-xl px-4 py-10 sm:py-20">
        <Header />

        <main id="main" className="space-y-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">Contact</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Hiring, or have a question about a project? Send me a message. For Electric Trident work, email{" "}
              <a
                href="mailto:cody@electrictrident.com"
                className="text-blue-700 underline [overflow-wrap:anywhere] decoration-blue-700/30 underline-offset-4 transition-colors hover:decoration-blue-700 dark:text-blue-400 dark:decoration-blue-400/30 dark:hover:decoration-blue-400"
              >
                cody@electrictrident.com
              </a>
              .
            </p>
          </div>

          {/* always mounted, so screen readers announce what lands in it */}
          <div role="status">
            {status === "sent" && (
              <div className="space-y-1 rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-zinc-800 dark:bg-zinc-900">
                <h2 className="font-medium">Message sent</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Thanks for reaching out.
                </p>
              </div>
            )}
          </div>

          {status !== "sent" && (
            <form
              className="contact-form"
              action="https://formspree.io/f/mjkabbwk"
              method="POST"
              onSubmit={send}
            >
              <div>
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  autoComplete="name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="message">Message</label>
                <textarea
                  name="message"
                  id="message"
                  required
                ></textarea>
              </div>
              {/* Honeypot: bots fill it, humans never see it. Formspree drops any
                  submission where _gotcha is non-empty. */}
              <div className="absolute -left-[5000px]" aria-hidden="true">
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              {status === "offline" && (
                <p role="alert" className="text-sm text-red-700 dark:text-red-400">
                  You&apos;re offline, so this didn&apos;t send. Reconnect and try again; your message is still here.
                </p>
              )}
              <button type="submit" disabled={status === "sending"} className="btn-primary w-full">
                {status === "sending" ? "Sending..." : "Send message"}
              </button>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}
