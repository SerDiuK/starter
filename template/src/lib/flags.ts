import { createHash } from "node:crypto";

// Percentage of users who get each flag. The FLAGS env var (comma-separated names) turns a flag on for everyone,
// for local runs and tests.
export const flags = {
    example: 0,
} satisfies Record<string, number>;

export type Flag = keyof typeof flags;

// A stable number from 0 to 99 for this key and user, so a user keeps their bucket across requests.
export function bucket(key: string, userId: string) {
    return createHash("sha256").update(`${key}:${userId}`).digest().readUInt32BE(0) % 100;
}

export function isEnabled(flag: Flag, userId: string) {
    const forced = (process.env.FLAGS ?? "").split(",").map((name) => name.trim());

    if (forced.includes(flag)) return true;

    return bucket(flag, userId) < flags[flag];
}

// Splits users evenly between the variants of an experiment; the first variant is the control.
export function variant<const V extends readonly [string, ...string[]]>(
    experiment: string,
    userId: string,
    variants: V,
) {
    return variants[bucket(experiment, userId) % variants.length] as V[number];
}
