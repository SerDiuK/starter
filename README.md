# starter

A Next.js starter for take-homes and live coding exercises, and the Claude Code skill that sets it up. The skill reads the spec, asks only what the spec leaves open, trims the template to fit, then installs, checks and commits it, so the first minutes go into the plan rather than the tooling.

The setup comes from [Marktperspectief](https://github.com/SerDiuK/marktperspectief), cut down to what any app needs.

## What's in the template

- Next.js 16 (App Router), React 19, strict TypeScript, Tailwind 4, pnpm
- Biome for formatting and linting, ESLint for Next's rules and blank lines between statements
- Vitest with colocated tests, and Playwright for end-to-end tests
- `pnpm check`: type check, lint and tests in one command, run before every review
- Drizzle on SQLite (libSQL), with an in-memory database for tests
- `flags.ts`: percentage rollouts and A/B variants that stay stable per user, and `track()` as the one place events leave the app
- An `items` example, end to end, for agents to copy, deleted when the first real feature lands
- A `CLAUDE.md` with the stack, layout, commands and how to work, and permissions for the usual `pnpm` commands
- CI on GitHub Actions

Each part except the base can be dropped: `node scripts/setup.mjs --name my-app --no-db --no-example --no-growth --no-e2e`.

## Install

As a plugin:

```sh
claude plugin marketplace add SerDiuK/starter
claude plugin install starter@starter
```

Then run `/starter:new-app my-app` with the spec, or a path to it. Without the plugin, copy `template/` and run `node scripts/setup.mjs --name my-app` in it.
