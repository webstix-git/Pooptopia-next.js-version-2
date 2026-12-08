export const WSX_SITE_ID = "d914b53f01da4c54";
export const WSX_ENDPOINT =
  "https://ywwxvriolxwuqcwjaluh.supabase.co/functions/v1/track-event";

declare global {
  interface Window {
    wsxTrack?: (name: string, data?: unknown) => void;
    doNotTrack?: string | null;
  }
}

function isLocalHost() {
  if (typeof window === "undefined") return true;
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1" || host.endsWith(".local");
}

function shouldSkipTracking() {
  if (typeof window === "undefined") return true;
  if (isLocalHost()) return true;
  if (navigator.doNotTrack === "1" || window.doNotTrack === "1") return true;
  return false;
}

function getSessionId() {
  try {
    const key = "_wsx_sid";
    const existing = sessionStorage.getItem(key);
    if (existing) return existing;
    const next = `${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
    sessionStorage.setItem(key, next);
    return next;
  } catch {
    return null;
  }
}

function sendWsxPayload(payload: Record<string, unknown>, useBeacon = false) {
  if (shouldSkipTracking()) return;

  const body = JSON.stringify({
    site_id: WSX_SITE_ID,
    session_id: getSessionId(),
    ...payload,
  });

  try {
    if (useBeacon && typeof navigator.sendBeacon === "function") {
      navigator.sendBeacon(WSX_ENDPOINT, new Blob([body], { type: "application/json" }));
      return;
    }

    void fetch(WSX_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
      credentials: "omit",
      mode: "no-cors",
    });
  } catch {
    // Never break the host page
  }
}

function utmParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source"),
    utm_medium: params.get("utm_medium"),
    utm_campaign: params.get("utm_campaign"),
    utm_term: params.get("utm_term"),
    utm_content: params.get("utm_content"),
  };
}

/** Pageview without third-party history monkey-patching (breaks Firefox + Next Link). */
export function trackWsxPageview(path?: string) {
  if (shouldSkipTracking()) return;
  const nextPath = path || `${window.location.pathname}${window.location.search}`;
  const utm = utmParams();
  sendWsxPayload({
    event_type: "pageview",
    path: nextPath,
    page_title: document.title || null,
    referrer: document.referrer || null,
    screen_w: window.screen.width,
    screen_h: window.screen.height,
    viewport_w: window.innerWidth,
    viewport_h: window.innerHeight,
    language: navigator.language || null,
    ...utm,
  });
}

/** Fire a Midwest Family Portal custom event (estimate click, phone tap, form submit, etc.). */
export function trackWsxEvent(name: string, data?: Record<string, unknown>) {
  if (shouldSkipTracking()) return;

  if (typeof window.wsxTrack === "function") {
    window.wsxTrack(name, data ?? null);
    return;
  }

  sendWsxPayload({
    event_type: "custom",
    path: `${window.location.pathname}${window.location.search}`,
    custom_data: { name, data: data ?? null },
  });
}

export function installWsxTrackApi() {
  if (typeof window === "undefined") return;
  window.wsxTrack = (name, data) => {
    sendWsxPayload({
      event_type: "custom",
      path: `${window.location.pathname}${window.location.search}`,
      custom_data: { name, data: data ?? null },
    });
  };
}
