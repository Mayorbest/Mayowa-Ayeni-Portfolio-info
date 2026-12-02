"use client";

import { useState } from "react";
import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // No Formspree ID yet? Open the visitor's email app with the message filled in.
    if (!site.formspreeId) {
      const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-line bg-surface p-10 text-center">
        <CheckCircle2 size={44} className="text-emerald-400" />
        <h3 className="mt-4 font-display text-2xl font-bold">Message sent!</h3>
        <p className="mt-2 text-muted">Thank you for reaching out. I&apos;ll get back to you soon.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-semibold text-electric hover:underline">
          Send another message
        </button>
      </div>
    );
  }

  const field =
    "w-full rounded-lg border border-line bg-page px-4 py-3 text-ink placeholder:text-muted/70 transition focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/30";

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium">Your name</span>
          <input name="name" required autoComplete="name" placeholder="Ada Okafor" className={field} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium">Email address</span>
          <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm font-medium">What&apos;s it about?</span>
        <select name="topic" className={field} defaultValue="Internship">
          <option>Internship</option>
          <option>Solar / electrical job</option>
          <option>Web project</option>
          <option>Collaboration</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-medium">Message</span>
        <textarea name="message" required rows={6} placeholder="Tell me a little about what you have in mind…" className={field} />
      </label>

      {status === "error" && (
        <p className="text-sm text-red-400">
          Something went wrong. Please try again, or email me directly at {site.email}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 font-semibold text-white transition hover:glow-electric disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? <LoaderCircle size={18} className="animate-spin" /> : <Send size={18} />}
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
