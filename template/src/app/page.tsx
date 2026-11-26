import { Suspense } from "react";
import { AddItemForm } from "@/features/items/add-item-form";
import { ItemList } from "@/features/items/item-list";

export const dynamic = "force-dynamic";

export default function Home() {
    return (
        <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-12">
            <h1 className="text-3xl font-bold">Items</h1>
            <AddItemForm />
            <Suspense>
                <ItemList />
            </Suspense>
        </main>
    );
}
