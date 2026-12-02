"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

const services = [
  "Pooptopia Premium Package",
  "Pooptopia Prestige Package",
  "Pooptopia Precision Clean",
  "Paw Protection by Pooptopia",
];

type FieldName = "name" | "email" | "phone" | "service";

const fieldLabels: Record<FieldName, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  service: "Service",
};

function formatMissingList(labels: string[]) {
  if (labels.length === 0) return "";
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} and ${labels[1]}`;
  return `${labels.slice(0, -1).join(", ")}, and ${labels[labels.length - 1]}`;
}

export function ContactForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Partial<Record<FieldName, boolean>>>({});
  const [message, setMessage] = useState("");

  function clearFieldError(field: FieldName) {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const service = String(data.get("service") || "").trim();

    const nextErrors: Partial<Record<FieldName, boolean>> = {};
    if (!name) nextErrors.name = true;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = true;
    if (!phone) nextErrors.phone = true;
    if (!service) nextErrors.service = true;

    const missing = (Object.keys(nextErrors) as FieldName[]).map((key) => fieldLabels[key]);
    setErrors(nextErrors);

    if (missing.length > 0) {
      setMessage(`Please fill in: ${formatMissingList(missing)}.`);
      return;
    }

    setMessage("");
    router.push("/contact/thank-you");
  }

  return (
    <form className="reference-contact-form" noValidate onSubmit={onSubmit}>
      <p className="reference-contact-form-note">
        Fields marked with an asterisk (<span className="required-field-mark">*</span>) are required.
      </p>
      {message ? (
        <p className="reference-contact-form-error" role="alert">
          {message}
        </p>
      ) : null}
      <div className="reference-contact-form-fields">
        <label className={errors.name ? "is-invalid" : undefined}>
          <span>
            Name: <span className="required-field-mark">*</span>
          </span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            aria-invalid={errors.name || undefined}
            onChange={() => {
              clearFieldError("name");
              setMessage("");
            }}
          />
        </label>
        <label className={errors.email ? "is-invalid" : undefined}>
          <span>
            Email: <span className="required-field-mark">*</span>
          </span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            aria-invalid={errors.email || undefined}
            onChange={() => {
              clearFieldError("email");
              setMessage("");
            }}
          />
        </label>
        <label className={errors.phone ? "is-invalid" : undefined}>
          <span>
            Phone: <span className="required-field-mark">*</span>
          </span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            required
            aria-invalid={errors.phone || undefined}
            onChange={() => {
              clearFieldError("phone");
              setMessage("");
            }}
          />
        </label>
        <label className={errors.service ? "is-invalid" : undefined}>
          <span>
            Service: <span className="required-field-mark">*</span>
          </span>
          <select
            name="service"
            required
            defaultValue=""
            aria-invalid={errors.service || undefined}
            onChange={() => {
              clearFieldError("service");
              setMessage("");
            }}
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Message:</span>
          <textarea name="message" rows={4} />
        </label>
      </div>
      <button type="submit">Send message</button>
    </form>
  );
}
