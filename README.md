# SMS Platform Testing Framework

An end-to-end testing framework built with Playwright Test and TypeScript. It covers the cabinet and admin interfaces through reusable page objects, fixtures, API clients, and optional database helpers.

## Technology stack

- Playwright Test 1.56+
- TypeScript 5 in strict mode
- Node.js and npm
- PrimeVue-aware page objects
- Qase TestOps integration
- Optional MySQL access through an SSH tunnel

## Repository structure

```text
fixtures/              Playwright fixtures, authentication helpers, and data builders
pages/                 Page objects for the cabinet and admin interfaces
src/api/               Typed API clients
src/db/                Optional MySQL and SSH tunnel support
src/types/             Shared request and response types
tests/admin/           Admin interface tests
tests/cabinet-new/     Cabinet tests grouped by product area
```

## Requirements

- A current Node.js LTS release
- npm
- Access to the target test environment
- Test account credentials
- MySQL and SSH credentials only when running database-backed tests

## Installation

Clone the repository and install the locked dependencies:

```bash
git clone https://github.com/karenn32/smsPlatTestinFramework.git
cd smsPlatTestinFramework
npm ci
```

Install the Playwright browser binaries:

```bash
npx playwright install
```

On Linux CI workers, install the required system dependencies as well:

```bash
npx playwright install --with-deps
```

## Configuration

Copy the example environment file and fill in only the values required by the tests you plan to run:

```bash
cp .env.example .env
```

On PowerShell:

```powershell
Copy-Item .env.example .env
```

The main configuration variables are:

| Variable                 | Purpose                                             |
| ------------------------ | --------------------------------------------------- |
| `API_BASE_URL`           | Backend API base URL                                |
| `WEB_BASE_URL`           | Cabinet web application base URL                    |
| `ADMIN_BASE_URL`         | Admin web application base URL                      |
| `CABINET_APP_LOGIN`      | Cabinet test account login                          |
| `CABINET_APP_PASSWORD`   | Cabinet test account password                       |
| `ADMIN_APP_LOGIN`        | Admin test account login                            |
| `ADMIN_APP_PASSWORD`     | Admin test account password                         |
| `DATABASE_USER_LOGIN`    | Login for tests that require the database user role |
| `DATABASE_USER_PASSWORD` | Password for the database user role                 |

Set `ENV=dev` or `ENV=stage` to use the corresponding `DEV_*` or `STAGE_*` URL and database variables. Without `ENV`, the unprefixed variables are used.

### Optional MySQL and SSH settings

Database-backed tests may also require:

- `MYSQL_SERVER_HOST`
- `MYSQL_PORT`
- `MYSQL_DATABASE`
- `MYSQL_USER`
- `MYSQL_PASSWORD`
- `MYSQL_SSH_HOST`
- `MYSQL_SSH_USERNAME`
- `MYSQL_SSH_KEY_PATH`
- `MYSQL_SSH_KEY_PASSPHRASE`

Keep private keys under `secrets/` and reference them by path. Never commit `.env` files, credentials, private keys, session files, database dumps, or production data.

## Running tests

Run the complete configured suite in headless mode:

```bash
npm test
```

Run the suite with a visible browser:

```bash
npm run test:headed
```

Run one file or directory:

```bash
npx playwright test tests/cabinet-new/email
npx playwright test tests/cabinet-new/auth/login.spec.ts
```

List tests without executing them:

```bash
npx playwright test --list
```

Open the latest HTML report:

```bash
npm run report
```

Playwright stores HTML reports in `playwright-report/` and test artifacts in `test-results/`. Traces are retained on failure, and screenshots are captured only for failed tests.

## Qase reporting

Qase reporting is disabled by default. To enable it, provide a token and set the reporting flag:

```dotenv
REPORT_TO_QASE=true
QASE_TESTOPS_API_TOKEN=your_token
```

The configured Qase project code is `GATUM`.

## Code style

Format supported source and documentation files with Prettier:

```bash
npm run format
```

Check formatting without changing files:

```bash
npx prettier --check "**/*.{ts,tsx,js,jsx,json,md}"
```

Page objects use stable `data-test` attributes whenever possible. Authentication and test data setup should use API fixtures instead of UI login or UI-based seeding.

## Public snapshot notes

This repository is a sanitized snapshot. Local credentials, private keys, SQL data dumps, phone-number fixtures, and internal smoke suites are intentionally excluded. Some database-backed or internal tests may therefore require private local assets before they can run.

## Troubleshooting

- If Playwright cannot find a browser executable, run `npx playwright install`.
- If a test reports a missing environment variable, add it to your local `.env` file.
- If authentication fails, verify the selected environment URLs and account credentials.
- If a database-backed test fails before execution, verify the MySQL connection and SSH key permissions.
- Use `npx playwright test --list` to validate test discovery without contacting the application.

## Contributing

1. Create a focused feature or fix branch.
2. Keep credentials and generated artifacts out of Git.
3. Run the relevant tests and formatting checks.
4. Describe the affected area and test coverage in the pull request.

## License

This project uses the ISC license declared in `package.json`.
