export function track(event: string, properties: Record<string, string | number | boolean> = {}) {
    if (process.env.NODE_ENV !== "production") console.info("[track]", event, properties);
}
