import { ArrowUpRight, CheckCircle2, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";

import { buildConsultationMailto } from "@/lib/consultation";

export function ConsultationForm() {
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const organization = String(form.get("organization") ?? "");
    const service = String(form.get("service") ?? "");
    const message = String(form.get("message") ?? "");

    setPrepared(true);
    window.location.href = buildConsultationMailto({ name, email, organization, service, message });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-card p-5 text-card-foreground shadow-lifted sm:p-7"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="consultation-name" className="field-label">
            Name *
          </label>
          <input
            id="consultation-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your name"
            className="field-input"
            onChange={() => setPrepared(false)}
          />
        </div>
        <div>
          <label htmlFor="consultation-email" className="field-label">
            Work email *
          </label>
          <input
            id="consultation-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@organization.org"
            className="field-input"
            onChange={() => setPrepared(false)}
          />
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="consultation-organization" className="field-label">
            Organization
          </label>
          <input
            id="consultation-organization"
            name="organization"
            type="text"
            autoComplete="organization"
            placeholder="Organization name"
            className="field-input"
            onChange={() => setPrepared(false)}
          />
        </div>
        <div>
          <label htmlFor="consultation-service" className="field-label">
            How can we help? *
          </label>
          <select
            id="consultation-service"
            name="service"
            required
            defaultValue=""
            className="field-input"
            onChange={() => setPrepared(false)}
          >
            <option value="" disabled>
              Select an area
            </option>
            <option>Project operations & process improvement</option>
            <option>Budget & financial management</option>
            <option>Program evaluation</option>
            <option>Facilitation & training</option>
            <option>Federal subcontracting or teaming</option>
            <option>Not sure yet</option>
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="consultation-message" className="field-label">
          What would you like to improve? *
        </label>
        <textarea
          id="consultation-message"
          name="message"
          required
          rows={4}
          placeholder="Share a little about the project, workflow, or budget challenge."
          className="field-input resize-none"
          onChange={() => setPrepared(false)}
        />
      </div>

      <button type="submit" className="button-primary mt-6 w-full border-0">
        Prepare consultation request
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </button>

      <div aria-live="polite" className="min-h-12 pt-4">
        {prepared ? (
          <p className="flex items-start gap-2 text-xs leading-5 text-muted-foreground">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
            Your draft is ready in your email app. Send it to complete your request.
          </p>
        ) : (
          <p className="flex items-start gap-2 text-xs leading-5 text-muted-foreground">
            <Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            This opens a pre-filled email to Opiaah. You can review it before sending.
          </p>
        )}
      </div>
    </form>
  );
}
