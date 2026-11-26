import { desc } from "drizzle-orm";
import { z } from "zod";
import type { Db } from "@/db/connect";
import { items } from "@/db/schema";

export const newItem = z.object({ title: z.string().trim().min(1, "Give it a title").max(200) });

export function listItems(db: Db) {
    return db.select().from(items).orderBy(desc(items.id));
}

export async function addItem(db: Db, input: z.input<typeof newItem>) {
    const { title } = newItem.parse(input);
    const [row] = await db.insert(items).values({ title }).returning();

    return row;
}
