import { fileURLToPath } from "node:url";
import { migrate } from "drizzle-orm/libsql/migrator";
import { connect } from "./connect";

const migrationsFolder = fileURLToPath(new URL("../../drizzle", import.meta.url));

export async function freshDb() {
    const db = connect({ url: ":memory:" });

    await migrate(db, { migrationsFolder });

    return db;
}
