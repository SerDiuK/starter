// The one place events leave the app. Swap the body for the real client (Amplitude, PostHog, …); callers stay the same.
export function track(event: string, properties: Record<string, string | number | boolean> = {}) {
    if (process.env.NODE_ENV !== "production") console.info("[track]", event, properties);
}
