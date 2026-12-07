import Script from "next/script";

const SITE_ID = "d914b53f01da4c54";
const ENDPOINT = "https://ywwxvriolxwuqcwjaluh.supabase.co/functions/v1/track-event";
const SCRIPT_SRC = "https://midwestfamilyportal.com/track.js";

export function MidwestFamilyPortalTracker() {
  return (
    <Script
      src={SCRIPT_SRC}
      strategy="afterInteractive"
      defer
      data-site={SITE_ID}
      data-endpoint={ENDPOINT}
    />
  );
}
