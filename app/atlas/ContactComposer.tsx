"use client";

import { useState, type FormEvent } from "react";
import { BiCheckCircle, BiSend } from "react-icons/bi";
import { useSocialProfile } from "@/app/providers";

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function ContactComposer() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");
  const { email: destination } = useSocialProfile();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!destination) {
      setStatus("Add an email address to the Studio Profile before sending a message.");
      return;
    }

    const subject = `${form.subject} — ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:${destination}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app should open with the message ready to send.");
  }

  return (
    <form className="atlas-contact-form" onSubmit={submit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="atlas-field">
          Your name
          <input
            required
            maxLength={80}
            autoComplete="name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
          />
        </label>
        <label className="atlas-field">
          Email address
          <input
            required
            type="email"
            maxLength={160}
            autoComplete="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
          />
        </label>
      </div>
      <label className="atlas-field mt-5">
        What is this about?
        <input
          required
          maxLength={140}
          value={form.subject}
          onChange={(event) => setForm({ ...form, subject: event.target.value })}
        />
      </label>
      <label className="atlas-field mt-5">
        A little context
        <textarea
          required
          maxLength={4000}
          rows={7}
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
        />
      </label>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" className="atlas-button atlas-button--citron">
          <BiSend aria-hidden="true" />
          Open email app
        </button>
        {status ? (
          <p className="flex items-center gap-2 text-sm text-[var(--atlas-river)]" role="status">
            <BiCheckCircle aria-hidden="true" />
            {status}
          </p>
        ) : null}
      </div>
    </form>
  );
}
