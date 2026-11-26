"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { track } from "@/lib/analytics";
import { addItem, newItem } from "@/lib/items";

export type AddItemState = { error?: string };

export async function addItemAction(_previous: AddItemState, formData: FormData): Promise<AddItemState> {
    const parsed = newItem.safeParse({ title: formData.get("title") });

    if (!parsed.success) return { error: z.prettifyError(parsed.error) };

    await addItem(db, parsed.data);
    track("item_added");
    refresh();

    return {};
}
