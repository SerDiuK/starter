import { describe, expect, it } from "vitest";
import { freshDb } from "@/db/test-db";
import { addItem, listItems } from "./items";

describe("items", () => {
    it("lists the newest first, with titles trimmed", async () => {
        const db = await freshDb();

        await addItem(db, { title: "First" });
        await addItem(db, { title: "  Second  " });

        expect((await listItems(db)).map(({ title }) => title)).toEqual(["Second", "First"]);
    });

    it("refuses an empty title", async () => {
        const db = await freshDb();

        await expect(addItem(db, { title: "   " })).rejects.toThrow("Give it a title");
    });
});
