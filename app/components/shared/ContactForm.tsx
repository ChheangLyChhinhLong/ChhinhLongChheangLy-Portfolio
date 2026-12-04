"use client";

import { FormEvent, useState } from "react";
import { BiCheckCircle, BiSend } from "react-icons/bi";
import { useSocialProfile } from "@/app/providers";

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<"idle" | "ready" | "error">("idle");
  const [error, setError] = useState("");
  const { email: destinationEmail } = useSocialProfile();

  const update = (field: keyof typeof initialForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (status !== "idle") setStatus("idle");
    if (status === "error") setError("");
  };

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!destinationEmail) {
      setError("Add an email address to the Studio Profile before sending a message.");
      setStatus("error");
      return;
    }

    const subject = `${form.subject} — ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:${destinationEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("ready");
  }

  return (
    <form onSubmit={submit} className="studio-rule-grid p-5 sm:p-7" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field-label">Name<input className="studio-control" required maxLength={80} value={form.name} onChange={(event) => update("name", event.target.value)} placeholder="Your name" /></label>
        <label className="field-label">Email<input className="studio-control" required type="email" maxLength={160} value={form.email} onChange={(event) => update("email", event.target.value)} placeholder="you@example.com" /></label>
      </div>
      <label className="field-label mt-5">Subject<input className="studio-control" required maxLength={140} value={form.subject} onChange={(event) => update("subject", event.target.value)} placeholder="A project, collaboration, or hello" /></label>
      <label className="field-label mt-5">Message<textarea className="studio-control" required maxLength={4000} rows={6} value={form.message} onChange={(event) => update("message", event.target.value)} placeholder="Tell me a little about what you are building..." /></label>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" className="ios-button-primary">
          <BiSend className="text-lg" />
          Open email app
        </button>
        {status === "ready" && <p className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400" role="status"><BiCheckCircle className="text-lg" /> Your email app should open with the message ready to send.</p>}
        {status === "error" && <p className="text-sm text-rose-600 dark:text-rose-400" role="alert">{error}</p>}
      </div>
    </form>
  );
}