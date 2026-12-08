"use client";

import { useEffect, useId, useRef } from "react";
import { trackConversion } from "@/lib/conversion-track";

const STYLESHEET =
  "https://d3ey4dbjkt2f6s.cloudfront.net/assets/external/work_request_embed.css";
const SCRIPT =
  "https://d3ey4dbjkt2f6s.cloudfront.net/assets/static_link/work_request_embed_snippet.js";
const FORM_URL =
  "https://clienthub.getjobber.com/client_hubs/c2c3283b-1fee-4b15-b250-b85c50bb9940/public/work_request/embedded_work_request_form?form_id=1695918";

/**
 * Jobber’s embed URL is not a normal standalone iframe page.
 * Their snippet fetches that URL, extracts the iframe HTML, injects it,
 * then resizes it via postMessage. Loading FORM_URL directly leaves a blank box.
 */
export function ServiceRequestForm() {
  const reactId = useId().replace(/:/g, "");
  const containerId = `jobber-estimate-form-${reactId}`;
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    trackConversion("Estimate_Request_Form_View", {
      form: "Estimate Request Form",
    });

    const root = containerRef.current;
    if (!root) return;

    root.replaceChildren();
    root.id = containerId;

    if (!document.getElementById("jobber-work-request-css")) {
      const link = document.createElement("link");
      link.id = "jobber-work-request-css";
      link.rel = "stylesheet";
      link.href = STYLESHEET;
      link.media = "screen";
      document.head.appendChild(link);
    }

    const script = document.createElement("script");
    script.src = `${SCRIPT}?t=${Date.now()}`;
    script.setAttribute("clienthub_id", containerId);
    script.setAttribute("form_url", FORM_URL);

    // Jobber reads document.currentScript for clienthub_id / form_url.
    // Dynamically inserted scripts often have currentScript === null.
    const descriptor = Object.getOwnPropertyDescriptor(Document.prototype, "currentScript");
    Object.defineProperty(document, "currentScript", {
      configurable: true,
      enumerable: false,
      get: () => script,
    });

    const restoreCurrentScript = () => {
      try {
        if (descriptor) {
          Object.defineProperty(Document.prototype, "currentScript", descriptor);
        }
        Reflect.deleteProperty(document, "currentScript");
      } catch {
        // ignore
      }
    };

    script.addEventListener("load", restoreCurrentScript);
    script.addEventListener("error", restoreCurrentScript);
    document.body.appendChild(script);

    function onMessage(event: MessageEvent) {
      const data = event.data;
      const text =
        typeof data === "string"
          ? data
          : data && typeof data === "object"
            ? JSON.stringify(data)
            : "";
      if (!text) return;
      const lower = text.toLowerCase();
      if (
        lower.includes("success") ||
        lower.includes("submitted") ||
        lower.includes("thank") ||
        lower.includes("complete")
      ) {
        trackConversion("Estimate_Request_Form_Submission", {
          form: "Estimate Request Form",
        });
      }
    }

    window.addEventListener("message", onMessage);

    return () => {
      window.removeEventListener("message", onMessage);
      restoreCurrentScript();
      script.remove();
      root.replaceChildren();
    };
  }, [containerId]);

  return (
    <div className="request-form">
      <div ref={containerRef} id={containerId} className="request-form-mount" />
      <p className="request-form-fallback">
        Form not loading?{" "}
        <a href={FORM_URL} target="_blank" rel="noopener noreferrer">
          Open the estimate request form
        </a>
        .
      </p>
    </div>
  );
}
