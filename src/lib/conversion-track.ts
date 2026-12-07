import { trackWsxEvent } from "@/lib/wsx-track";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Client-facing conversion event names (GA4 + Webstix). */
export type ConversionEvent =
  | "Request_Your_Estimate_Click"
  | "Phone_Number_Click"
  | "Contact_Form_Submission"
  | "Estimate_Request_Form_View"
  | "Estimate_Request_Form_Submission";

function trackGaEvent(name: ConversionEvent, data?: Record<string, unknown>) {
  if (typeof window === "undefined") return;

  const params = {
    event_category: "Conversion",
    event_label: name.replace(/_/g, " "),
    ...data,
  };

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", name, params);
      return;
    }
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...params });
  } catch {
    // Never break the host page
  }
}

/**
 * Track client conversion actions in both:
 * - Midwest Family Portal / Webstix (custom events)
 * - Google Analytics 4 (mark these as key events / conversions)
 */
export function trackConversion(
  name: ConversionEvent,
  data?: Record<string, unknown>,
) {
  trackWsxEvent(name, data);
  trackGaEvent(name, data);
}
