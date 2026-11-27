"use client";

import { useState } from "react";
import { services, site } from "@/lib/content";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
export default function EnquiryForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState("");
  function prepare(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const value = (name: string) => String(fields.get(name) ?? "").trim();
    const next: Errors = {};
    if (!value("name")) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email")))
      next.email = "Please enter a valid email address.";
    if (!value("message"))
      next.message = "Tell us what you would like us to make.";
    setErrors(next);
    setDraft("");
    const first = Object.keys(next)[0];
    if (first) {
      event.currentTarget
        .querySelector<HTMLElement>(`[name="${first}"]`)
        ?.focus();
      return;
    }
    const body = [
      `Name: ${value("name")}`,
      `Email: ${value("email")}`,
      `Phone: ${value("phone") || "Not provided"}`,
      `Stonework: ${value("service")}`,
      "",
      value("message"),
    ].join("\n");
    setDraft(
      `mailto:${site.email}?subject=${encodeURIComponent("Stonework enquiry: " + value("service"))}&body=${encodeURIComponent(body)}`,
    );
  }
  return (
    <form
      className="enquiry-form"
      onSubmit={prepare}
      noValidate
      onChange={() => {
        if (draft) setDraft("");
      }}
    >
      <div className="enquiry-fields">
        <div className="enquiry-field">
          <label htmlFor="enquiry-name">
            Your name <span>(required)</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "enquiry-name-error" : undefined}
          />
          {errors.name && (
            <p id="enquiry-name-error" className="field-error">
              {errors.name}
            </p>
          )}
        </div>
        <div className="enquiry-field">
          <label htmlFor="enquiry-email">
            Email address <span>(required)</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "enquiry-email-error" : undefined}
          />
          {errors.email && (
            <p id="enquiry-email-error" className="field-error">
              {errors.email}
            </p>
          )}
        </div>
        <div className="enquiry-field">
          <label htmlFor="enquiry-phone">
            Phone number <span>(optional)</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
          />
        </div>
        <div className="enquiry-field">
          <label htmlFor="enquiry-service">What are you planning?</label>
          <select id="enquiry-service" name="service">
            <option>Help me choose</option>
            {services.map((s) => (
              <option key={s.slug}>{s.title}</option>
            ))}
            <option>Stone supply enquiry</option>
          </select>
        </div>
      </div>
      <div className="enquiry-field">
        <label htmlFor="enquiry-message">
          Tell us about your project <span>(required)</span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          required
          maxLength={3000}
          aria-invalid={!!errors.message}
          aria-describedby={`enquiry-message-help${errors.message ? " enquiry-message-error" : ""}`}
        />
        <p id="enquiry-message-help" className="field-help">
          Include your dimensions, material preferences and project location.
        </p>
        {errors.message && (
          <p id="enquiry-message-error" className="field-error">
            {errors.message}
          </p>
        )}
      </div>
      <p className="enquiry-explanation">
        We’ll prepare an email for you to review and send. You can attach your
        plans in your email app.
      </p>
      <button type="submit" className="button accent">
        Prepare email enquiry
      </button>
      {draft && (
        <div className="enquiry-draft" role="status">
          <p>
            Your enquiry is ready. Open your email app to review it, attach any
            plans and send it to Baltic Stone.
          </p>
          <a className="button dark" href={draft}>
            Open email draft
          </a>
        </div>
      )}
      <noscript>
        <p>
          To enquire, email <a href={`mailto:${site.email}`}>{site.email}</a> or
          call <a href={`tel:${site.tel}`}>{site.phone}</a>.
        </p>
      </noscript>
    </form>
  );
}
