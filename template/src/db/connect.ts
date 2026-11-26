import { drizzle } from "drizzle-orm/libsql";

export type Db = ReturnType<typeof connect>;

export const localConnection = { url: process.env.DATABASE_URL ?? "file:.data/dev.db" };

export function connect(connection: { url: string; authToken?: string }) {
    return drizzle({ connection, casing: "snake_case" });
}
