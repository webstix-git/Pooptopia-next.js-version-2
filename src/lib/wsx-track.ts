export const WSX_SITE_ID = "d914b53f01da4c54";
export const WSX_ENDPOINT =
  "https://ywwxvriolxwuqcwjaluh.supabase.co/functions/v1/track-event";
export const WSX_SCRIPT_SRC = "https://midwestfamilyportal.com/track.js";

declare global {
  interface Window {
    wsxTrack?: (name: string, data?: unknown) => void;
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

/** Fire a Midwest Family Portal custom event (estimate click, phone tap, form submit, etc.). */
export function trackWsxEvent(name: string, data?: Record<string, unknown>) {
  if (shouldSkipTracking()) return;

  if (typeof window.wsxTrack === "function") {
    window.wsxTrack(name, data ?? null);
    return;
  }

  // Fallback if track.js has not exposed wsxTrack yet
  try {
    void fetch(WSX_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        site_id: WSX_SITE_ID,
        session_id: getSessionId(),
        event_type: "custom",
        path: window.location.pathname + window.location.search,
        custom_data: { name, data: data ?? null },
      }),
      keepalive: true,
      credentials: "omit",
      mode: "no-cors",
    });
  } catch {
    // Never break the host page
  }
}
