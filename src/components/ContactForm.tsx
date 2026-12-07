"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

const CONTACT_FORM_URL =
  process.env.NEXT_PUBLIC_CONTACT_FORM_URL?.trim() ||
  "https://ywwxvriolxwuqcwjaluh.supabase.co/functions/v1/form-submit/b4ad54dc-2bad-4b3a-934b-2ed5beeb5102";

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

function resolveRedirectPath(redirectUrl?: string) {
  if (!redirectUrl) return "/contact/thank-you";
  if (redirectUrl.startsWith("http://") || redirectUrl.startsWith("https://")) {
    try {
      return new URL(redirectUrl).pathname || "/contact/thank-you";
    } catch {
      return "/contact/thank-you";
    }
  }
  return redirectUrl.startsWith("/") ? redirectUrl : `/${redirectUrl}`;
}

export function ContactForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Partial<Record<FieldName, boolean>>>({});
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function clearFieldError(field: FieldName) {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const service = String(data.get("service") || "").trim();
    const note = String(data.get("message") || "").trim();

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

    if (!CONTACT_FORM_URL) {
      setMessage("Contact form is not configured. Please call or email us instead.");
      return;
    }

    setMessage("");
    setSubmitting(true);

    try {
      const response = await fetch(CONTACT_FORM_URL, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          service,
          message: note,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { success?: boolean; redirect_url?: string; error?: string; message?: string }
        | null;

      if (!response.ok || !payload?.success) {
        setMessage(
          payload?.error ||
            payload?.message ||
            "Something went wrong sending your message. Please try again.",
        );
        return;
      }

      router.push(resolveRedirectPath(payload.redirect_url));
    } catch {
      setMessage("Something went wrong sending your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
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
            disabled={submitting}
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
            disabled={submitting}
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
            disabled={submitting}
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
            disabled={submitting}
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
          <textarea name="message" rows={4} disabled={submitting} />
        </label>
      </div>
      <button type="submit" disabled={submitting}>
        {submitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
