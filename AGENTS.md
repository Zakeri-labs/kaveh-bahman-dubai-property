# Repository Guidelines

## Project Structure & Module Organization
This repository is a TanStack Start + React + TypeScript app. Keep application code in `src/`:

- `src/routes/` contains file-based routes such as `index.tsx`, `about.tsx`, and `contact.tsx`.
- `src/components/` holds shared UI and page sections; `src/components/ui/` contains shadcn-style primitives.
- `src/i18n/` stores language dictionaries and the language provider.
- `src/lib/` and `src/hooks/` contain utilities and reusable hooks.
- `src/assets/` stores static images.

Do not add Next.js-style folders like `src/pages/`. `src/routes/__root.tsx` is the app shell, and `src/routeTree.gen.ts` is generated code and should not be edited by hand.

## Build, Test, and Development Commands
Use `npm` for local work because `package-lock.json` is tracked.

- `npm run dev` starts the Vite dev server.
- `npm run build` creates the production build.
- `npm run build:dev` builds with development settings for debugging.
- `npm run preview` serves the built app locally.
- `npm run lint` runs ESLint across the repo.
- `npm run format` applies Prettier formatting.

## Coding Style & Naming Conventions
Write TypeScript with strict typing and 2-space indentation, matching the existing files. Prefer PascalCase for React components (`Hero.tsx`), camelCase for helpers (`use-mobile.tsx`, `utils.ts`), and route filenames that mirror URLs (`services.tsx` -> `/services`). Use the `@/` alias for imports from `src/`. Keep styling in `src/styles.css` and existing component class patterns rather than introducing a second styling system.

## Testing Guidelines
There is no dedicated automated test suite configured yet. Before opening a PR, run `npm run lint` and `npm run build`, then manually smoke-test the main routes (`/`, `/about`, `/services`, `/contact`) and language flows. If you add tests, place them under `src/` as `*.test.ts` or `*.test.tsx` near the code they cover.

## Commit & Pull Request Guidelines
Recent history includes short commits, but prefer clear imperative messages like `Add Arabic services copy` over vague summaries like `Changes`. PRs should include a short description, testing notes, and screenshots for UI updates. If the branch is synced with Lovable, avoid rebasing, amending, or force-pushing published commits because that can break the mirrored project history.
