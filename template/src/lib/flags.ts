import { createHash } from "node:crypto";

const rolloutPercent = {
    example: 0,
} satisfies Record<string, number>;

type Flag = keyof typeof rolloutPercent;

function hash(key: string, userId: string) {
    return createHash("sha256").update(`${key}:${userId}`).digest().readUInt32BE(0);
}

export function isEnabled(flag: Flag, userId: string) {
    const forced = (process.env.FLAGS ?? "").split(",").map((name) => name.trim());

    if (forced.includes(flag)) return true;

    return hash(flag, userId) % 100 < rolloutPercent[flag];
}

export function variant<const V extends readonly [string, ...string[]]>(
    experiment: string,
    userId: string,
    variants: V,
) {
    return variants[hash(experiment, userId) % variants.length] as V[number];
}
