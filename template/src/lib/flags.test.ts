import { afterEach, describe, expect, it, vi } from "vitest";
import { isEnabled, variant } from "./flags";

const users = Array.from({ length: 200_000 }, (_, index) => `user-${index}`);

describe("flags", () => {
    afterEach(() => vi.unstubAllEnvs());

    it("keeps each user in the same variant across releases", () => {
        expect(users.slice(0, 10).map((user) => variant("example", user, ["a", "b"]))).toEqual([
            "a",
            "b",
            "b",
            "b",
            "b",
            "a",
            "b",
            "b",
            "b",
            "b",
        ]);
    });

    it("keeps a 0% flag off until FLAGS turns it on for everyone", () => {
        expect(users.some((user) => isEnabled("example", user))).toBe(false);

        vi.stubEnv("FLAGS", "other, example");

        expect(users.every((user) => isEnabled("example", user))).toBe(true);
    });

    it("splits users evenly between variants", () => {
        const variants = ["control", "monthly-first", "annual-first"] as const;
        const picks = users.map((user) => variant("paywall", user, variants));

        for (const option of variants) {
            const share = picks.filter((pick) => pick === option).length / users.length;

            expect(Math.abs(share - 1 / 3)).toBeLessThan(0.003);
        }
    });
});
