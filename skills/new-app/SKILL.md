---
name: new-app
description: Sets up a new Next.js app from Thomas's starter template, trimmed to a spec — database or not, flags and analytics, end-to-end tests — then installs and checks it, and proposes a plan. Use when the user asks to scaffold, start or set up a new app or project, starts a take-home or live coding exercise from an empty folder, or runs /new-app. Not for adding to an existing codebase.
argument-hint: "[folder name] [spec or path to the spec]"
---

# New app

Set up a working app from the starter in about a minute, so the time goes into the spec, not the tooling. Speed matters more than options: this often runs at the start of a timed exercise.

$ARGUMENTS

## 1. Read the spec, decide, ask once

Read the spec from the arguments, a file they name, or the conversation. From it, decide each option:

| Option | Keep when | Flag to drop it |
|---|---|---|
| Database (Drizzle on SQLite, in-memory in tests) | anything is stored | `--no-db` |
| Example feature (`items`, end to end) | a database is kept and the agents need a pattern to copy; it's deleted once the first real feature lands | `--no-example` |
| Growth (`flags.ts` with rollouts and A/B variants, `track()`) | the spec has users, a funnel, an experiment, or a product team in the loop | `--no-growth` |
| End-to-end tests (Playwright) | there's a UI flow worth checking in a browser | `--no-e2e` |

Ask only about what the spec leaves open, in one message with your default for each, and ask the spec's own open questions in the same message (who uses it, what "done" means, what's out of scope). With no spec, ask for one in a line and keep everything.

## 2. Copy the template

The template is the `template/` folder of this plugin: two levels up from this skill's base directory (`<base>/../../template`). If it isn't there, clone it: `git clone --depth 1 https://github.com/SerDiuK/starter "${TMPDIR:-/tmp}/starter"` and use `${TMPDIR:-/tmp}/starter/template`.

The target is the folder name from the arguments, or the current directory when it holds nothing but `.git`. Never copy over existing files: ask for another folder instead.

```sh
cp -R <template>/. <target>
cd <target>
node scripts/setup.mjs --name <folder name> [flags from step 1]
```

`setup.mjs` deletes what was dropped, fixes `package.json`, CI and `CLAUDE.md`, and deletes itself.

## 3. Install and check

```sh
git init -q -b main    # unless the target already is a repo
pnpm install
pnpm db:migrate        # with a database
pnpm check
git add -A
```

If `pnpm check` fails, fix it before going on: the starter must start green.

Don't commit: the first commit waits for the user's go. Before it, set this repo's `user.email` to the address the user commits personal work with; their instructions may name it, otherwise ask.

## 4. Fill in CLAUDE.md, then plan

- Replace the comment under the title in `CLAUDE.md` with one or two sentences from the spec: what the app does and for whom. Add the spec's constraints and the answers to step 1's questions as bullets under it, and stage it.
- Then propose a plan: the spec split into small steps, each one testable on its own and each a commit, with the order and what each step's test checks. With the growth option, name the flag and the event for each user-facing change. Wait for a go before building.

## Reply

Keep it short: the folder, what was kept and dropped (one line), `pnpm check` green, the setup staged and waiting for a go to commit, and the plan. Don't explain the template; `CLAUDE.md` does.
