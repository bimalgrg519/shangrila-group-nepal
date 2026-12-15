"use client";

import { type FormEvent, useState } from "react";

import { site } from "@/lib/site";

type Intent = "corporate" | "apartments" | "law";

const labels: Record<Intent, string> = {
  corporate: "Corporate inquiry",
  apartments: "Shangrila Apartments inquiry",
  law: "Law firm inquiry",
};

const field =
  "w-full border border-line bg-white px-3.5 py-2.5 text-brand outline-none focus:border-brand";

export function InquiryForm({ intent }: { intent: Intent }) {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const consent = data.get("consent") === "on";
    if (!name || !phone || !message || !consent) return;

    const subject = encodeURIComponent(`${labels[intent]} — ${name}`);
    const body = encodeURIComponent(
      [
        `Intent: ${labels[intent]}`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        email ? `Email: ${email}` : null,
        "",
        message,
      ]
        .filter(Boolean)
        .join("\n")
    );

    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
    form.reset();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 border border-line bg-white p-6 sm:p-8">
      <p className="font-display text-lg font-semibold text-brand">{labels[intent]}</p>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted">Name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted">Phone</span>
          <input name="phone" required type="tel" autoComplete="tel" className={field} />
        </label>
      </div>

      <label className="block text-sm">
        <span className="mb-1.5 block text-muted">Email (optional)</span>
        <input name="email" type="email" autoComplete="email" className={field} />
      </label>

      <label className="block text-sm">
        <span className="mb-1.5 block text-muted">Message</span>
        <textarea name="message" required rows={4} className={field} />
      </label>

      <label className="flex items-start gap-2 text-sm text-muted">
        <input
          name="consent"
          type="checkbox"
          required
          className="mt-1 accent-[var(--forest-green)]"
        />
        <span>I agree to be contacted about this inquiry.</span>
      </label>

      <button type="submit" className="cta-primary px-7 py-2.5 text-[11px]">
        Submit
      </button>

      {status === "sent" ? (
        <p className="text-sm text-muted">
          Your email app should open with the message. If not, write to{" "}
          <a className="text-gold underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
