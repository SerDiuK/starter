import { connection } from "next/server";
import { db } from "@/db";
import { listItems } from "@/lib/items";

export async function ItemList() {
    await connection();

    const rows = await listItems(db);

    if (rows.length === 0) return <p className="text-sm text-muted-foreground">Nothing yet.</p>;

    return (
        <ul className="divide-y divide-border border-y border-border">
            {rows.map((item) => (
                <li key={item.id} className="py-2">
                    {item.title}
                </li>
            ))}
        </ul>
    );
}
