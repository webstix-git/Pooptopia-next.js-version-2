"use client";

import { useEffect } from "react";
import { trackConversion } from "@/lib/conversion-track";

const FORM_URL =
  "https://clienthub.getjobber.com/client_hubs/c2c3283b-1fee-4b15-b250-b85c50bb9940/public/work_request/embedded_work_request_form?form_id=1695918";

export function ServiceRequestForm() {
  useEffect(() => {
    trackConversion("Estimate_Request_Form_View", {
      form: "Estimate Request Form",
    });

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
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className="request-form">
      <iframe
        className="request-form-frame"
        title="Request an estimate"
        src={FORM_URL}
        loading="eager"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="payment *; clipboard-write *"
      />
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
