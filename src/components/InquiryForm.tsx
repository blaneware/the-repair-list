"use client";

import { FormEvent, useState } from "react";

const KINDS = [
  { value: "submit", label: "Submit a repair shop" },
  { value: "claim", label: "Claim a listing" },
  { value: "closure", label: "Report a closure or correction" },
  { value: "featured", label: "Ask about a featured listing" },
];

export function InquiryForm({ defaultShop = "" }: { defaultShop?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json()) as { error?: string };
      if (!response.ok) {
        setStatus("error");
        setMessage(body.error ?? "The form could not be sent.");
        return;
      }
      form.reset();
      setStatus("sent");
      setMessage("Thank you. The note was saved for review.");
    } catch {
      setStatus("error");
      setMessage("The form could not be sent. Try again in a moment.");
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label className="hidden">
        Company website
        <input name="company_website" tabIndex={-1} autoComplete="off" />
      </label>
      <label>
        What is this about?
        <select name="kind" defaultValue={defaultShop ? "claim" : "submit"} required>
          {KINDS.map((kind) => (
            <option key={kind.value} value={kind.value}>
              {kind.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Your name
        <input name="name" required maxLength={120} autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required maxLength={160} autoComplete="email" />
      </label>
      <label>
        Shop name
        <input name="shopName" maxLength={160} defaultValue={defaultShop} />
      </label>
      <label>
        State
        <input name="state" maxLength={40} placeholder="For example, Oregon" />
      </label>
      <label>
        Shop website
        <input name="website" type="url" maxLength={300} placeholder="https://" />
      </label>
      <label>
        Details
        <textarea name="details" required maxLength={4000} rows={6} />
      </label>
      {message ? (
        <p className={status === "error" ? "notice" : "form-status"} role="status">
          {message}
        </p>
      ) : null}
      <button className="button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send for review"}
      </button>
    </form>
  );
}
