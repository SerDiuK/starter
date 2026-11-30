"use client";

import { useActionState } from "react";
import { Button } from "@/components/button";
import { Input } from "@/components/input";
import { type AddItemState, addItemAction } from "./actions";

export function AddItemForm() {
    const [state, action, pending] = useActionState<AddItemState, FormData>(addItemAction, {});

    return (
        <form action={action} className="flex flex-col gap-2">
            <div className="flex gap-2">
                <Input
                    name="title"
                    aria-label="Title"
                    placeholder="New item"
                    defaultValue={state.title}
                    className="flex-1"
                />
                <Button type="submit" variant="primary" disabled={pending}>
                    Add
                </Button>
            </div>
            {state.error && (
                <p role="alert" className="text-sm text-destructive">
                    {state.error}
                </p>
            )}
        </form>
    );
}
