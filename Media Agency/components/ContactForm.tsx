"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { brand } from "@/lib/site";

const FORMSPREE = process.env.NEXT_PUBLIC_FORMSPREE_URL;

export function ContactForm() {
  const searchParams = useSearchParams();
  const defaultRole = searchParams.get("role") === "creative" ? "creative" : "school";
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!FORMSPREE) {
      const form = e.currentTarget;
      const fd = new FormData(form);
      const name = String(fd.get("name") ?? "");
      const email = String(fd.get("email") ?? "");
      const org = String(fd.get("organization") ?? "");
      const role = String(fd.get("role") ?? "");
      const message = String(fd.get("message") ?? "");
      const subject = encodeURIComponent(`${brand.name} inquiry from ${name || email}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nOrganization: ${org}\nRole: ${role}\n\n${message}`,
      );
      window.location.href = `mailto:hello@${brand.domain}?subject=${subject}&body=${body}`;
      return;
    }
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const data = new FormData(form);
      const res = await fetch(FORMSPREE, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("ok");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="rounded-2xl border border-line bg-panel/70 p-6 shadow-sm shadow-black/20 sm:p-8">
      {!FORMSPREE ? (
        <p className="mb-6 text-sm text-mist">
          Add{" "}
          <code className="rounded border border-line bg-ink px-1.5 py-0.5 text-xs text-mist">
            NEXT_PUBLIC_FORMSPREE_URL
          </code>{" "}
          to enable the form, or use the button below to email{" "}
          <a className="text-ember hover:underline" href={`mailto:hello@${brand.domain}`}>
            hello@{brand.domain}
          </a>
          .
        </p>
      ) : null}

      {status === "ok" ? (
        <p className="text-sm font-medium text-mist" role="status">
          Thanks — we’ll get back to you shortly.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-xs font-semibold uppercase text-mist">
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              autoComplete="name"
              className="mt-2 w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm text-paper placeholder:text-mist/50 focus:border-ember/50 focus:outline-none focus:ring-1 focus:ring-ember/25"
              placeholder="Jordan Smith"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-xs font-semibold uppercase text-mist">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="mt-2 w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm text-paper placeholder:text-mist/50 focus:border-ember/50 focus:outline-none focus:ring-1 focus:ring-ember/25"
              placeholder="you@school.edu"
            />
          </div>
          <div>
            <label htmlFor="organization" className="block text-xs font-semibold uppercase text-mist">
              School or company
            </label>
            <input
              id="organization"
              name="organization"
              className="mt-2 w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm text-paper placeholder:text-mist/50 focus:border-ember/50 focus:outline-none focus:ring-1 focus:ring-ember/25"
              placeholder="University of …"
            />
          </div>
          <div>
            <span className="block text-xs font-semibold uppercase text-mist">I’m reaching out as</span>
            <div className="mt-2 flex flex-wrap gap-4">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-mist">
                <input
                  type="radio"
                  name="role"
                  value="Athletic department / school"
                  defaultChecked={defaultRole === "school"}
                  className="text-ember focus:ring-ember"
                />
                Athletic department
              </label>
              <label className="flex cursor-pointer items-center gap-2 text-sm text-mist">
                <input
                  type="radio"
                  name="role"
                  value="Creative / freelancer"
                  defaultChecked={defaultRole === "creative"}
                  className="text-ember focus:ring-ember"
                />
                Creative
              </label>
            </div>
          </div>
          <div>
            <label htmlFor="message" className="block text-xs font-semibold uppercase text-mist">
              What should we know?
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="mt-2 w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm text-paper placeholder:text-mist/50 focus:border-ember/50 focus:outline-none focus:ring-1 focus:ring-ember/25"
              placeholder="Sports, timeline, scope, links to references…"
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-full bg-ember py-3 text-sm font-semibold text-paper transition hover:bg-ember/90 disabled:opacity-60 focus-visible:focus-ring sm:w-auto sm:px-10"
          >
            {FORMSPREE ? (status === "sending" ? "Sending…" : "Send message") : "Open email"}
          </button>
          {status === "error" ? (
            <p className="text-sm text-mist" role="alert">
              Something went wrong. Email{" "}
              <a href={`mailto:hello@${brand.domain}`} className="underline">
                hello@{brand.domain}
              </a>{" "}
              directly.
            </p>
          ) : null}
        </form>
      )}
    </div>
  );
}
