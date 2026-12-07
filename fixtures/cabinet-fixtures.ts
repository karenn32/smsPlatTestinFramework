import { test as base, request, type APIRequestContext, type Page } from '@playwright/test';
import { getApiBaseUrl, getBearerToken } from '../src/api/client';
import { env } from './utils/env';
import { getSessionCookies, loginViaApiAndSetCookies } from './utils/auth';

type CabinetFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
};

type DatabaseFixtures = {
  databaseToken: string;
  databaseRequest: APIRequestContext;
};

type AuthFixtureOptions = {
  loginEnv: string;
  passwordEnv: string;
};

type PageFixtureOptions<TPageObject> = {
  databaseUser?: boolean;
  afterLoaded?: (pageObject: TPageObject) => Promise<void>;
};

type SessionCookieFixtures = {
  whatsappSessionCookies: SessionCookies;
};

type LoadedPageObject = {
  open: () => Promise<unknown>;
  expectLoaded: () => Promise<unknown>;
};

type FixtureTuple<TScope extends 'test' | 'worker', TValue> = [
  (fixtures: any, use: (value: TValue) => Promise<void>) => Promise<void>,
  { scope: TScope },
];

const cabinetOnboardingGuideTitle = 'Welcome to your cabinet';

function cabinetOnboardingGuideDialog(page: Page) {
  return page.locator('.p-dialog', {
    has: page.getByRole('heading', { name: cabinetOnboardingGuideTitle }),
  });
}

async function dismissCabinetOnboardingGuideDialog(page: Page) {
  await page.evaluate((title) => {
    const root = Array.from(document.querySelectorAll<HTMLElement>('.p-dialog')).find((dialog) => {
      return dialog.textContent?.includes(title);
    });

    if (!root) return;

    const dontShowAgainCheckbox = root.querySelector<HTMLInputElement>('#onboarding-dont-show');
    if (dontShowAgainCheckbox && !dontShowAgainCheckbox.checked) {
      dontShowAgainCheckbox.click();
    }

    const skipButton = Array.from(root.querySelectorAll<HTMLButtonElement>('button')).find((button) => {
      return button.getAttribute('aria-label') === 'Skip' || button.textContent?.trim() === 'Skip';
    });

    if (!skipButton) {
      throw new Error('Onboarding guide Skip button was not found');
    }

    skipButton.click();
  }, cabinetOnboardingGuideTitle);
}

export async function skipCabinetOnboardingGuide(page: Page) {
  const dialog = cabinetOnboardingGuideDialog(page);
  const isVisible = await dialog.isVisible({ timeout: 3_000 }).catch(() => false);

  if (!isVisible) return;

  await dismissCabinetOnboardingGuideDialog(page);
  await dialog.waitFor({ state: 'hidden', timeout: 5_000 }).catch(() => undefined);
}

async function installCabinetOnboardingGuideHandler(page: Page) {
  await page.addLocatorHandler(
    cabinetOnboardingGuideDialog(page),
    async () => {
      await dismissCabinetOnboardingGuideDialog(page);
    },
    { noWaitAfter: true }
  );
}

export const cabinetTokenFixture: FixtureTuple<'test', string> = [
  async ({}, use: (token: string) => Promise<void>) => {
    const token = await getBearerToken(env('CABINET_APP_LOGIN'), env('CABINET_APP_PASSWORD'));
    await use(token);
  },
  { scope: 'test' },
];

export const cabinetWorkerTokenFixture: FixtureTuple<'worker', string> = [
  async ({}, use: (token: string) => Promise<void>) => {
    const token = await getBearerToken(env('CABINET_APP_LOGIN'), env('CABINET_APP_PASSWORD'));
    await use(token);
  },
  { scope: 'worker' },
];

export const databaseTokenFixture: FixtureTuple<'test', string> = [
  async ({}, use: (token: string) => Promise<void>) => {
    const token = await getBearerToken(env('DATABASE_USER_LOGIN'), env('DATABASE_USER_PASSWORD'));
    await use(token);
  },
  { scope: 'test' },
];

export function tokenFixture(options: AuthFixtureOptions) {
  return [
    async ({}, use: (token: string) => Promise<void>) => {
      const token = await getBearerToken(env(options.loginEnv), env(options.passwordEnv));
      await use(token);
    },
    { scope: 'test' },
  ] as FixtureTuple<'test', string>;
}

export const cabinetRequestFixture: FixtureTuple<'test', APIRequestContext> = [
  async ({ cabinetToken }: { cabinetToken: string }, use: (ctx: APIRequestContext) => Promise<void>) => {
    const ctx = await request.newContext({
      baseURL: getApiBaseUrl(),
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${cabinetToken}`,
      },
    });
    await use(ctx);
    await ctx.dispose();
  },
  { scope: 'test' },
] as FixtureTuple<'test', APIRequestContext>;

export const cabinetWorkerRequestFixture: FixtureTuple<'worker', APIRequestContext> = [
  async ({ cabinetToken }: { cabinetToken: string }, use: (ctx: APIRequestContext) => Promise<void>) => {
    const ctx = await request.newContext({
      baseURL: getApiBaseUrl(),
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${cabinetToken}`,
      },
    });
    await use(ctx);
    await ctx.dispose();
  },
  { scope: 'worker' },
] as FixtureTuple<'worker', APIRequestContext>;

export const databaseRequestFixture: FixtureTuple<'test', APIRequestContext> = [
  async (
    { databaseToken }: { databaseToken: string },
    use: (ctx: APIRequestContext) => Promise<void>
  ) => {
    const ctx = await request.newContext({
      baseURL: getApiBaseUrl(),
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${databaseToken}`,
      },
    });
    await use(ctx);
    await ctx.dispose();
  },
  { scope: 'test' },
] as FixtureTuple<'test', APIRequestContext>;

export const whatsappSessionCookiesFixture: FixtureTuple<'worker', SessionCookies> = [
  async ({}, use: (cookies: SessionCookies) => Promise<void>) => {
    const cookies = await getSessionCookies();
    await use(cookies);
  },
  { scope: 'worker' },
] as FixtureTuple<'worker', SessionCookies>;

export function cabinetPageFixture<TPageObject extends LoadedPageObject>(
  PageObject: new (page: Page) => TPageObject,
  options: PageFixtureOptions<TPageObject> = {}
) {
  return async ({ page }: { page: Page }, use: (pageObject: TPageObject) => Promise<void>) => {
    const pageObject = new PageObject(page);

    await loginViaApiAndSetCookies(page.context(), { databaseUser: options.databaseUser });
    await pageObject.open();
    await skipCabinetOnboardingGuide(page);
    await pageObject.expectLoaded();
    await options.afterLoaded?.(pageObject);

    await use(pageObject);
  };
}

export function sessionCookiePageFixture<TPageObject extends LoadedPageObject>(
  PageObject: new (page: Page) => TPageObject,
  options: Pick<PageFixtureOptions<TPageObject>, 'afterLoaded'> = {}
) {
  return async (
    { page, whatsappSessionCookies }: { page: Page; whatsappSessionCookies: SessionCookies },
    use: (pageObject: TPageObject) => Promise<void>
  ) => {
    const pageObject = new PageObject(page);

    await installCabinetOnboardingGuideHandler(page);
    await page.context().addCookies(whatsappSessionCookies);
    await pageObject.open();
    await skipCabinetOnboardingGuide(page);
    await pageObject.expectLoaded();
    await options.afterLoaded?.(pageObject);

    await use(pageObject);
  };
}

export const test = base.extend<CabinetFixtures>({
  page: async ({ page }, use) => {
    await installCabinetOnboardingGuideHandler(page);
    await use(page);
  },
  cabinetToken: cabinetTokenFixture,
  cabinetRequest: cabinetRequestFixture,
});

export const expect = base.expect;

export type { APIRequestContext, Page };
export type { CabinetFixtures, DatabaseFixtures, SessionCookieFixtures };
export type SessionCookies = Awaited<ReturnType<typeof getSessionCookies>>;
