"use client";

import { useEffect } from "react";

// PostHog project token for alecbolingbroke.com. It is public by design (every visitor's browser sees it).
const POSTHOG_TOKEN = "phc_ufk7XPD3Yi9HhQRWJV7VQsppSTXfAJ3bWqW3TivzBkF3";

/**
 * Page views and clicks to PostHog, cookieless: nothing is stored in the visitor's browser, so no consent
 * banner. PostHog still counts unique visitors per day by hashing on its own side.
 * Runs only on the live domain (apex and www), and loads the library after the page, not in the main bundle.
 */
export function Analytics() {
  useEffect(() => {
    if (!POSTHOG_TOKEN || !location.hostname.endsWith("alecbolingbroke.com")) return;
    import("posthog-js").then(({ default: posthog }) =>
      posthog.init(POSTHOG_TOKEN, {
        api_host: "https://us.i.posthog.com",
        cookieless_mode: "always",
        capture_pageview: "history_change",
        person_profiles: "never",
        disable_session_recording: true,
      }),
    );
  }, []);
  return null;
}
