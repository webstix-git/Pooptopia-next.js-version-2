"use client";

import { useEffect } from "react";
import { trackConversion } from "@/lib/conversion-track";
import {
  WSX_ENDPOINT,
  WSX_SCRIPT_SRC,
  WSX_SITE_ID,
} from "@/lib/wsx-track";
import { REQUEST_URL } from "@/lib/site";

const SCRIPT_ID = "midwest-family-portal-track";

function isEstimateHref(href: string) {
  try {
    const url = new URL(href, window.location.origin);
    return (
      url.pathname === REQUEST_URL ||
      url.pathname.startsWith(`${REQUEST_URL}/`)
    );
  } catch {
    return false;
  }
}

function isPhoneHref(href: string) {
  return href.trim().toLowerCase().startsWith("tel:");
}

function loadTrackerScript() {
  if (document.getElementById(SCRIPT_ID)) return;

  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.src = WSX_SCRIPT_SRC;
  script.defer = true;
  script.setAttribute("data-site", WSX_SITE_ID);
  script.setAttribute("data-endpoint", WSX_ENDPOINT);

  // track.js reads document.currentScript for data-* attrs; Next/async load often nulls it.
  const descriptor = Object.getOwnPropertyDescriptor(Document.prototype, "currentScript");
  Object.defineProperty(document, "currentScript", {
    configurable: true,
    enumerable: false,
    get: () => script,
  });

  const restore = () => {
    try {
      if (descriptor) {
        Object.defineProperty(Document.prototype, "currentScript", descriptor);
      }
      // Remove instance override if still present
      Reflect.deleteProperty(document, "currentScript");
    } catch {
      // ignore
    }
  };

  script.addEventListener("load", restore);
  script.addEventListener("error", restore);
  document.body.appendChild(script);
}

export function MidwestFamilyPortalTracker() {
  useEffect(() => {
    loadTrackerScript();

    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!anchor || !anchor.href) return;

      if (isEstimateHref(anchor.href)) {
        trackConversion("Request_Your_Estimate_Click", {
          href: anchor.getAttribute("href") || REQUEST_URL,
          label: (anchor.textContent || "").trim().slice(0, 80) || null,
        });
        return;
      }

      if (isPhoneHref(anchor.href)) {
        trackConversion("Phone_Number_Click", {
          href: anchor.getAttribute("href") || anchor.href,
          label: (anchor.textContent || "").trim().slice(0, 80) || null,
        });
      }
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
