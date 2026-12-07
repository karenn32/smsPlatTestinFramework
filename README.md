# Gatum-Auto-Testing

## Getting started

To make it easy for you to get started with GitLab, here's a list of recommended next steps.

Already a pro? Just edit this README.md and make it your own. Want to make it easy? [Use the template at the bottom](#editing-this-readme)!

# Gatum Auto Testing

Набор Playwright тестов на TypeScript для проекта "Gatum" (структура страниц + e2e тесты).

## Коротко

Проект использует Playwright + TypeScript. Тесты находятся в папке `tests/`, страницы и helpers — в `pages/` и `common/`.

Основные команды (в `package.json`):

- `npm test` — запускает `playwright test`.
- `npm run test:headed` — запускает тесты в режиме с GUI.
- `npm run report` — открывает отчёт Playwright (`playwright show-report`).
- `npm run codegen` — запускает `playwright codegen`.
- `npm run format` — запускает Prettier по всему репозиторию (включён в devDependencies).

## Требования

- Node.js (LTS) — рекомендуемую версию смотрите в окружении команды. Проверено на Node 18+.

# Gatum Auto Testing

A Playwright + TypeScript end-to-end test suite for the Gatum project (page objects and e2e tests).

## Overview

This repository contains Playwright tests written in TypeScript. Tests are located under `tests/`. Page objects and helpers are located under `pages/` and `pages/common/`.

Available npm scripts (see `package.json`):

- `npm test` — run `playwright test` (headless)
- `npm run test:headed` — run tests in headed mode (useful for debugging)
- `npm run report` — open Playwright report (`playwright show-report`)
- `npm run codegen` — launch Playwright codegen
- `npm run format` — run Prettier across the repository

## Requirements

- Node.js (LTS recommended). The project works with Node 18+.
- npm (or yarn/pnpm) to install dependencies.

## Installation

Clone the repository and install dependencies:

```powershell
git clone <repo-url>
cd auto
npm install
```

Optionally install Playwright browsers:

```powershell
npx playwright install
```

## Environment variables

Create a local `.env` file (do not commit secrets). The test suite uses these variables:

- `CABINET_APP_LOGIN` — login for the cabinet app
- `CABINET_APP_PASSWORD` — password for the cabinet app

Example `.env`:

```
CABINET_APP_LOGIN=someone@example.com
CABINET_APP_PASSWORD=supersecret
```

The repository already ignores `.env` files in `.gitignore`.

### Secrets (SSH keys, local-only)

Private keys must NOT be committed. Put them under [secrets/](secrets/) (the folder is ignored by git) and reference them from `.env` via file paths.

### MySQL (optional)

If you need to run checks or seed data directly in MySQL during tests, configure the following variables in `.env`:

- `MYSQL_SERVER_HOST`, `MYSQL_PORT`, `MYSQL_DATABASE`, `MYSQL_USER`, `MYSQL_PASSWORD`

Optionally, if MySQL is only доступен через SSH tunnel:

- `MYSQL_SSH_HOST`, `MYSQL_SSH_PORT` (default `22`), `MYSQL_SSH_USERNAME`, `MYSQL_SSH_KEY_PATH`

DB helper is available in [src/db/mysql.ts](src/db/mysql.ts).

## Running tests

Run the full test suite (headless):

```powershell
npm test
```

Run a single test file:

```powershell
npx playwright test tests/cabinet-new/auth/login.spec.ts
```

Run tests in headed mode:

```powershell
npm run test:headed
```

Test reports are generated in `playwright-report/`, and test artifacts appear in `test-results/`.

## Formatting and VS Code

Prettier is configured for this project. Run formatting manually:

```powershell
npm run format
```

I added workspace settings in `.vscode/settings.json` to enable `formatOnSave` and set Prettier as the default formatter. If format-on-save does not work, open Command Palette → "Format Document With..." → "Configure Default Formatter..." and select Prettier.

Recommended VS Code extensions are in `.vscode/extensions.json` (`esbenp.prettier-vscode`, `dbaeumer.vscode-eslint`).

## Project structure

- `pages/` — Page objects grouped by area (e.g. `cabinet-new`, `admin`, `common`)
- `tests/` — Playwright test suites
- `data/` — helper data and snapshots
- `trace/`, `playwright-report/`, `test-results/` — test artifacts (ignored)

## CI / Integration tips

Suggested CI steps:

- `npm ci`
- `npx playwright install --with-deps` (useful in container environments)
- `npx playwright test --reporter=list`

It can be useful to run a style check step:

```powershell
npx prettier --check "**/*.{ts,tsx,js,jsx,json,md}"
```

## Troubleshooting

- If `npx tsc --noEmit` reports errors that come from `node_modules`, you can run `npx tsc --noEmit --skipLibCheck` to ignore library type errors while debugging your own code.
- If Playwright cannot find browsers, run `npx playwright install`.
- Ensure required environment variables are present when running tests that use real credentials.

## Pre-commit formatting (optional)

Consider adding Husky + lint-staged to run `npm run format` before commits. I can add this configuration if you want.

## Contributing

1. Create a branch named `feature/` or `fix/`.
2. Run `npm run format` and `npx playwright test` locally before opening a PR.
3. Describe what the tests cover in the PR description.

## Authors & Acknowledgements

This repository was created to automate e2e testing. Thanks to the Playwright and Prettier projects and contributors.

## License

Specify your project license here (if applicable).
