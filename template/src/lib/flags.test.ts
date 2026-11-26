import { afterEach, describe, expect, it, vi } from "vitest";
import { bucket, isEnabled, variant } from "./flags";

const users = Array.from({ length: 2000 }, (_, index) => `user-${index}`);

describe("flags", () => {
    afterEach(() => vi.unstubAllEnvs());

    it("keeps a user in the same bucket", () => {
        expect(bucket("example", "user-1")).toBe(bucket("example", "user-1"));
    });

    it("lets FLAGS turn a flag on for everyone", () => {
        expect(isEnabled("example", "user-1")).toBe(false);

        vi.stubEnv("FLAGS", "other, example");

        expect(isEnabled("example", "user-1")).toBe(true);
    });

    it("splits users roughly evenly between variants", () => {
        const control = users.filter((user) => variant("paywall", user, ["control", "annual-first"]) === "control");

        expect(control.length / users.length).toBeCloseTo(0.5, 1);
    });
});
