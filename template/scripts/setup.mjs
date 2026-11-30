#!/usr/bin/env node

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

process.chdir(fileURLToPath(new URL("..", import.meta.url)));

const { values } = parseArgs({
    options: {
        name: { type: "string" },
        "no-db": { type: "boolean", default: false },
        "no-example": { type: "boolean", default: false },
        "no-growth": { type: "boolean", default: false },
        "no-e2e": { type: "boolean", default: false },
    },
});

const db = !values["no-db"];
const example = db && !values["no-example"];
const growth = !values["no-growth"];
const e2e = !values["no-e2e"];

const remove = (...paths) => {
    for (const path of paths) rmSync(path, { recursive: true, force: true });
};

const edit = (path, change) => writeFileSync(path, change(readFileSync(path, "utf8")));

const replace = (path, from, to = "") =>
    edit(path, (text) => {
        if (!text.includes(from)) throw new Error(`${path} no longer contains ${JSON.stringify(from)}`);

        return text.replace(from, to);
    });

// Drops the `<!-- if:key -->…<!-- end:key -->` blocks of the options left out, and the markers of the rest.
const keepBlocks = (path, kept) =>
    edit(path, (text) =>
        text.replace(/<!-- if:(\w+) -->\n?([\s\S]*?)<!-- end:\1 -->\n?/g, (_, key, body) => (kept[key] ? body : "")),
    );

const pkg = JSON.parse(readFileSync("package.json", "utf8"));

const dropPackages = (...names) => {
    for (const name of names) {
        delete pkg.dependencies[name];
        delete pkg.devDependencies[name];
    }
};

const dropScripts = (test) => {
    for (const script of Object.keys(pkg.scripts)) if (test(script)) delete pkg.scripts[script];
};

if (values.name) {
    pkg.name = values.name;

    const title = values.name.replace(/[-_]+/g, " ").replace(/^\w/, (letter) => letter.toUpperCase());

    replace("src/app/layout.tsx", 'title: "Starter"', `title: "${title}"`);
    replace("CLAUDE.md", "# Starter", `# ${title}`);
}

if (!example) {
    remove("src/features/items", "src/lib/items.ts", "src/lib/items.test.ts", "e2e/items.spec.ts", "drizzle");
    writeFileSync(
        "src/app/page.tsx",
        `export default function Home() {
    return (
        <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-12">
            <h1 className="text-3xl font-bold">${pkg.name}</h1>
        </main>
    );
}
`,
    );
    writeFileSync(
        "e2e/home.spec.ts",
        `import { expect, test } from "@playwright/test";

test("renders the home page", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
`,
    );
    writeFileSync("src/db/schema.ts", "// Tables go here; then run `pnpm db:generate`.\nexport {};\n");
    // An empty journal, so `db:migrate` and `freshDb()` work before the first migration.
    mkdirSync("drizzle/meta", { recursive: true });
    writeFileSync(
        "drizzle/meta/_journal.json",
        `${JSON.stringify({ version: "7", dialect: "sqlite", entries: [] }, null, 2)}\n`,
    );
}

if (!db) {
    remove("src/db", "drizzle", "drizzle.config.ts");
    dropPackages("@libsql/client", "drizzle-orm", "drizzle-kit");
    dropScripts((script) => script.startsWith("db:"));
    replace("playwright.config.ts", "pnpm db:migrate && ");
    replace("playwright.config.ts", '        env: { DATABASE_URL: "file:.data/e2e.db" },\n');
    replace(".github/workflows/ci.yml", "      - run: pnpm db:check\n");
}

if (!growth) {
    remove("src/lib/flags.ts", "src/lib/flags.test.ts", "src/lib/analytics.ts");

    if (example) {
        replace("src/features/items/actions.ts", 'import { track } from "@/lib/analytics";\n');
        replace("src/features/items/actions.ts", '    track("item_added");\n');
    }
}

if (!e2e) {
    remove("e2e", "playwright.config.ts");
    dropPackages("@playwright/test");
    dropScripts((script) => script === "e2e");
    replace(
        ".github/workflows/ci.yml",
        "      - run: pnpm exec playwright install --with-deps chromium\n      - run: pnpm e2e\n",
        db ? "      - run: pnpm db:migrate\n      - run: pnpm build\n" : "      - run: pnpm build\n",
    );
    replace("CLAUDE.md", " `e2e/items.spec.ts`,");
}

writeFileSync("package.json", `${JSON.stringify(pkg, null, 4)}\n`);
keepBlocks("CLAUDE.md", { db, example, growth, e2e });

remove("scripts");

console.log(
    `Set up ${pkg.name}: ${[db && "database", example && "example", growth && "flags", e2e && "e2e"].filter(Boolean).join(", ") || "bare"}.`,
);
console.log(
    `Next: ${["pnpm install", db && !example && "add a table, pnpm db:generate", db && "pnpm db:migrate"].filter(Boolean).join(", ")}.`,
);
