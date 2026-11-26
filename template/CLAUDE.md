@AGENTS.md

# Starter

<!-- One or two sentences: what this app does and for whom. Fill in from the spec. -->

## Stack

- Next.js 16 App Router, React 19, TypeScript (strict), Tailwind 4, pnpm, Node 22
- Biome formats and lints; ESLint adds Next's rules and the blank-line rule below
- Vitest for unit and integration tests, colocated as `*.test.ts`
<!-- if:e2e -->
- Playwright for end-to-end tests in `e2e/`; the config starts the dev server on port 3100
<!-- end:e2e -->
<!-- if:db -->
- Drizzle ORM (`casing: "snake_case"`) on SQLite through libSQL: `.data/dev.db` locally, `DATABASE_URL` to point elsewhere. Tests get an in-memory database with every migration applied from `freshDb()` in `src/db/test-db.ts`, so they touch no file.
<!-- end:db -->
<!-- if:growth -->
- Flags and experiments in `src/lib/flags.ts`: `isEnabled(flag, userId)` for a percentage rollout, `variant(experiment, userId, variants)` for an A/B split, both stable per user; `FLAGS=a,b` turns flags on for everyone. Events go through `track()` in `src/lib/analytics.ts`, the one place to plug in Amplitude or similar.
<!-- end:growth -->

## Layout

- `src/app/`: routes only: pages, layouts, route handlers and `globals.css`. A page that loads data does it in its own component behind `Suspense`.
- `src/components/`: UI with no domain knowledge (`Button`, `Input`, …), so swapping in a library changes one file. Every button is `Button`, every text field is `Input`.
- `src/features/<feature>/`: what a feature renders, and its server actions.
- `src/lib/`: server-side logic the features share. Pure logic takes its inputs (the database, today's date) as arguments, so tests can pass their own.
<!-- if:db -->
- `src/db/`: the Drizzle client (`connect.ts`), the tables (`schema.ts`) and the tests' database (`test-db.ts`). Migrations live in `drizzle/`.
<!-- end:db -->
<!-- if:example -->
- `items` (`src/lib/items.ts`, `src/features/items/`, `e2e/items.spec.ts`) is an example of the shape, end to end: a table, a Zod schema the action and the function share, a server action, a test on the in-memory database and an e2e test. Delete it when the first real feature lands.
<!-- end:example -->

## UI

- Dark Swiss theme in `src/app/globals.css`, with shadcn's token names (`--background`, `--primary`, `--muted-foreground`, `--accent` for hover, …). Components use the token classes, never raw colours or arbitrary values.
- Square corners, no shadows. Every interactive element shows hover (`--accent`), pressed (`--input`), keyboard focus (the ring) and disabled (half opacity, no pointer events), with `transition-colors`.

## Commands

- `pnpm dev`, `pnpm build`, `pnpm test`, `pnpm typecheck`, `pnpm lint`
- `pnpm check` runs typecheck, lint and tests: run it before every review and every commit.
- `pnpm format` runs Biome, then ESLint's `padding-line-between-statements`: a blank line after declarations, around blocks and before `return`.
<!-- if:e2e -->
- `pnpm e2e` runs Playwright; it starts its own dev server.
<!-- end:e2e -->
<!-- if:db -->
- `pnpm db:generate` writes a SQL migration to `drizzle/` from `schema.ts`, `pnpm db:migrate` applies it to the local database, `pnpm db:check` validates the migration files, `pnpm db:studio` opens Drizzle Studio. Avoid `drizzle-kit push`: it hangs on an interactive prompt.
<!-- end:db -->

## How we work

- Plan before code: split the spec into small steps, each one testable on its own, and agree on the plan before building. Ask about anything the spec leaves open instead of guessing.
- Finish what was asked, then propose the next step. Don't add features, dependencies or servers without a go.
- After each step: `pnpm check`, then compare the behaviour with the spec, then review the diff (`/code-review-thomas` when installed).
- No noise. Each test and assertion catches a regression no other one catches; each comment says what the code, its names and this file don't. Nothing without a caller.
- Validate input at the edge with Zod, and share the schema between the form's action and the logic.
<!-- if:growth -->
- A new user-facing change ships behind a flag, with the event that measures it, and the result that would make us roll it out or back.
<!-- end:growth -->
- When an agent makes the same mistake twice, add the rule here.
