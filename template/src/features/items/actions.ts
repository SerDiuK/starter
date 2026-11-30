"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { track } from "@/lib/analytics";
import { addItem, newItem } from "@/lib/items";

export type AddItemState = { error?: string; title?: string };

export async function addItemAction(_previous: AddItemState, formData: FormData): Promise<AddItemState> {
    const title = formData.get("title");
    const parsed = newItem.safeParse({ title });

    if (!parsed.success) {
        return {
            error: z.flattenError(parsed.error).fieldErrors.title?.[0],
            title: typeof title === "string" ? title : undefined,
        };
    }

    await addItem(db, parsed.data);
    track("item_added");
    refresh();

    return {};
}
