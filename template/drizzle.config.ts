import { defineConfig } from "drizzle-kit";
import { localConnection } from "./src/db/connect";

export default defineConfig({
    dialect: "turso",
    schema: "./src/db/schema.ts",
    out: "./drizzle",
    casing: "snake_case",
    dbCredentials: localConnection,
});
