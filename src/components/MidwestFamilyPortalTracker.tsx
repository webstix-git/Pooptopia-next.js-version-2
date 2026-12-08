"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import { trackConversion } from "@/lib/conversion-track";
import {
  installWsxTrackApi,
  trackWsxPageview,
  WSX_ENDPOINT,
  WSX_SITE_ID,
} from "@/lib/wsx-track";
import { REQUEST_URL } from "@/lib/site";

const SCRIPT_ID = "midwest-family-portal-track";
const SCRIPT_SRC = "https://midwestfamilyportal.com/track.js";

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
  if (typeof window === "undefined") return;
  if (document.getElementById(SCRIPT_ID)) return;

  const host = window.location.hostname;
  // Same skip rules as track.js — no need to inject locally.
  if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".local")) {
    installWsxTrackApi();
    return;
  }

  const pushState = history.pushState.bind(history);
  const replaceState = history.replaceState.bind(history);

  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.src = SCRIPT_SRC;
  script.defer = true;
  script.setAttribute("data-site", WSX_SITE_ID);
  script.setAttribute("data-endpoint", WSX_ENDPOINT);

  // track.js reads document.currentScript for data-* attrs.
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

  const neutralizeHistoryPatch = () => {
    // Their script wraps pushState/replaceState for SPA pageviews.
    // That wrapping breaks Next.js client navigation in Firefox.
    // Restore native history; we send SPA pageviews ourselves below.
    try {
      history.pushState = pushState;
      history.replaceState = replaceState;
    } catch {
      // ignore
    }
  };

  const finish = () => {
    // Defer restore so Safari/Firefox finish applying the script first.
    window.setTimeout(() => {
      neutralizeHistoryPatch();
      restoreCurrentScript();
      if (typeof window.wsxTrack !== "function") {
        installWsxTrackApi();
      }
    }, 0);
  };

  script.addEventListener("load", finish);
  script.addEventListener("error", finish);

  document.body.appendChild(script);
}

function TrackerEffects() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirstPageview = useRef(true);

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

  useEffect(() => {
    const query = searchParams?.toString();
    const path = `${pathname}${query ? `?${query}` : ""}`;

    // First pageview is sent by track.js on live; avoid double-counting.
    if (isFirstPageview.current) {
      isFirstPageview.current = false;
      if (
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1" ||
        window.location.hostname.endsWith(".local")
      ) {
        trackWsxPageview(path);
      }
      return;
    }

    trackWsxPageview(path);
  }, [pathname, searchParams]);

  return null;
}

export function MidwestFamilyPortalTracker() {
  return (
    <Suspense fallback={null}>
      <TrackerEffects />
    </Suspense>
  );
}
