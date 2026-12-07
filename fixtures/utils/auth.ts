import type { Page, BrowserContext } from '@playwright/test';
import { getBearerToken, sessionLogin } from '../../src/api/client';
import { env } from './env';

type AuthOptions = { databaseUser?: boolean };
type SessionCookies = Awaited<ReturnType<typeof sessionLogin>>['cookies'];

function resolveCredentials(options?: AuthOptions): { login: string; password: string } {
  return {
    login: options?.databaseUser ? env('DATABASE_USER_LOGIN') : env('CABINET_APP_LOGIN'),
    password: options?.databaseUser
      ? env('DATABASE_USER_PASSWORD')
      : env('CABINET_APP_PASSWORD'),
  };
}

function cloneCookies(cookies: SessionCookies): SessionCookies {
  return cookies.map((cookie) => ({ ...cookie }));
}

export async function getSessionCookies(options?: AuthOptions): Promise<SessionCookies> {
  const { login, password } = resolveCredentials(options);
  const { cookies } = await sessionLogin(login, password);
  return cloneCookies(cookies);
}

/**
 * Login via API and set session cookies in the browser context.
 * This allows the frontend to be authenticated without manual login.
 */
export async function loginViaApiAndSetCookies(
  context: BrowserContext,
  options?: AuthOptions
): Promise<void> {
  const cookies = await getSessionCookies(options);
  await context.addCookies(cookies);
}

/**
 * Login via API and set session cookies using page's context.
 * Convenience wrapper that extracts context from page.
 */
export async function loginViaApi(page: Page, options?: AuthOptions): Promise<void> {
  await loginViaApiAndSetCookies(page.context(), options);
}

/**
 * @deprecated Use loginViaApi instead. This is kept for backwards compatibility.
 * Login with API and inject authStore into localStorage.
 * Returns csrfToken (bearer token).
 */
export async function loginViaApiAndInjectAuthStore(
  page: Page,
  options?: AuthOptions
): Promise<string> {
  const { login, password } = resolveCredentials(options);

  const bearerToken = await getBearerToken(login, password);

  await loginViaApi(page, options);

  return bearerToken;
}
