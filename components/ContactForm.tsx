"use client";

import { useState, type FormEvent } from "react";
import { AlertIcon, SpinnerIcon } from "@/components/icons";

type Status = "idle" | "submitting" | "success" | "error";

const field =
  "w-full rounded-xl border border-line bg-surface px-4 py-3.5 text-base font-normal text-ink transition-colors focus:border-accent focus:outline-none";
const labelClass = "flex flex-col gap-2 text-[15px] font-medium";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          company: formData.get("company"),
        }),
      });

      const data = await response.json().catch(() => ({ ok: false }));

      if (!response.ok || !data.ok) {
        setStatus("error");
        setErrorMessage(data.error || "Something went wrong. Please try again.");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex min-h-[420px] flex-col items-start justify-center gap-3" role="status">
        <span className="flex size-[52px] items-center justify-center rounded-full bg-[#12A150] text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <p className="mt-2 text-[28px] font-semibold tracking-tight">Message sent</p>
        <p className="text-[17px] text-muted">Thanks for reaching out. I&apos;ll get back to you soon.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 cursor-pointer text-[15px] text-accent underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-[18px]">
      {/* Honeypot field — hidden from real users, bots tend to fill every input */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Your name
          <input type="text" name="name" required maxLength={100} autoComplete="name" className={field} />
        </label>
        <label className={labelClass}>
          Your email
          <input type="email" name="email" required maxLength={200} autoComplete="email" className={field} />
        </label>
      </div>

      <label className={labelClass}>
        What are you building?
        <textarea name="message" required maxLength={4000} rows={7} className={`${field} resize-none`} />
      </label>

      {status === "error" && (
        <p role="alert" className="flex items-center gap-2 text-[15px] text-[#C62828]">
          <AlertIcon className="size-4 shrink-0" />
          {errorMessage}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-accent px-7 py-4 text-[17px] font-medium text-white transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <SpinnerIcon className="size-4 animate-spin" />
              Sending…
            </>
          ) : (
            "Send message"
          )}
        </button>
        <span className="text-sm text-muted">Goes straight to my inbox</span>
      </div>
    </form>
  );
}
