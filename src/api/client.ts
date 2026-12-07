// src/api/client.ts
import { request, APIRequestContext, expect } from '@playwright/test';
import { apiBaseUrl, webBaseUrl } from '../../config';

export function getApiBaseUrl(): string {
  return apiBaseUrl;
}

export function getWebBaseUrl(): string {
  return webBaseUrl;
}

type BearerTokenCacheEntry = {
  token: string;
};

const bearerTokenCache = new Map<string, BearerTokenCacheEntry>();
const bearerTokenInflight = new Map<string, Promise<string>>();
const sessionLoginCache = new Map<string, SessionLoginResult>();
const sessionLoginInflight = new Map<string, Promise<SessionLoginResult>>();

function buildAuthCacheKey(username: string, password: string): string {
  return JSON.stringify({
    apiBaseUrl,
    webBaseUrl,
    username,
    password,
  });
}

/**
 * Creates a new API request context with the base URL set.
 */
export async function createApiContext(): Promise<APIRequestContext> {
  return request.newContext({ baseURL: apiBaseUrl });
}

/**
 * Creates a new API request context with Bearer token set.
 */
export async function createApiContextWithBearer(bearerToken: string): Promise<APIRequestContext> {
  return request.newContext({
    baseURL: apiBaseUrl,
    extraHTTPHeaders: {
      Authorization: `Bearer ${bearerToken}`,
      'Content-Type': 'application/json',
    },
  });
}

/**
 * Fetches a Bearer token for the Laravel API.
 * POST /cabinet/v1/auth/token
 * Body: { username, password }
 * Response: { token: "1|abc..." }
 */
export async function getBearerToken(
  username: string,
  password: string,
  ctx?: APIRequestContext
): Promise<string> {
  const cacheKey = buildAuthCacheKey(username, password);
  const cached = bearerTokenCache.get(cacheKey);
  if (cached) {
    return cached.token;
  }

  const inFlight = bearerTokenInflight.get(cacheKey);
  if (inFlight) {
    return inFlight;
  }

  const tokenPromise = (async () => {
    const reqCtx = ctx ?? (await createApiContext());
    const shouldDisposeCtx = !ctx;

    try {
      const res = await reqCtx.post('/cabinet/v1/auth/token', {
        data: { username, password },
        timeout: 15_000,
      });

      const bodyText = await res.text();
      expect(res.ok(), `Auth token failed: ${res.status()} ${bodyText}`).toBeTruthy();

      const json = JSON.parse(bodyText) as { token?: string };
      if (!json.token) {
        throw new Error(`Auth response missing token: ${bodyText}`);
      }

      bearerTokenCache.set(cacheKey, { token: json.token });
      return json.token;
    } finally {
      if (shouldDisposeCtx) {
        await reqCtx.dispose();
      }
    }
  })();

  bearerTokenInflight.set(cacheKey, tokenPromise);

  try {
    return await tokenPromise;
  } finally {
    bearerTokenInflight.delete(cacheKey);
  }
}

/**
 * Converts a regular API path into its bearer-authenticated token path.
 */
export function toTokenPath(path: string): string {
  return path.replace('/cabinet/v1/', '/cabinet/v1/token/');
}

/**
 * Builds a full API URL using the bearer-authenticated token path.
 */
export function buildTokenUrl(path: string): string {
  return `${apiBaseUrl}${toTokenPath(path)}`;
}

export type SessionLoginResult = {
  cookies: Array<{
    name: string;
    value: string;
    domain: string;
    path: string;
    expires: number;
    httpOnly: boolean;
    secure: boolean;
    sameSite: 'Strict' | 'Lax' | 'None';
  }>;
};

/**
 * Performs a Laravel session login suitable for browser-based tests.
 * 1. GET /sanctum/csrf-cookie to initialize the session and receive XSRF-TOKEN
 * 2. POST /cabinet/v1/auth/login with the X-XSRF-TOKEN header
 * Returns the cookies that should be installed into a browser context.
 *
 * Laravel Sanctum requires Origin/Referer headers for SPA authentication.
 */
export async function sessionLogin(
  username: string,
  password: string
): Promise<SessionLoginResult> {
  const cacheKey = buildAuthCacheKey(username, password);
  const cached = sessionLoginCache.get(cacheKey);
  if (cached) {
    return {
      cookies: cached.cookies.map((cookie) => ({ ...cookie })),
    };
  }

  const inFlight = sessionLoginInflight.get(cacheKey);
  if (inFlight) {
    return inFlight;
  }

  const loginPromise = (async () => {
    // Sanctum treats this as a stateful SPA login, so Origin and Referer must match the web app.
    const ctx = await request.newContext({
      baseURL: apiBaseUrl,
      extraHTTPHeaders: {
        Origin: webBaseUrl,
        Referer: `${webBaseUrl}/`,
      },
    });

    try {
      // Initialize the session so Sanctum can issue the XSRF cookie used by the login request.
      const csrfRes = await ctx.get('/sanctum/csrf-cookie', { timeout: 15_000 });
      if (!csrfRes.ok()) {
        throw new Error(`CSRF cookie request failed: ${csrfRes.status()}`);
      }

      // Read the XSRF token from the temporary session cookies.
      const storageAfterCsrf = await ctx.storageState();
      const xsrfCookie = storageAfterCsrf.cookies.find((c) => c.name === 'XSRF-TOKEN');
      if (!xsrfCookie) {
        throw new Error('XSRF-TOKEN cookie not found after csrf-cookie request');
      }

      // The cookie value is URL-encoded, but the request header expects the decoded token.
      const xsrfToken = decodeURIComponent(xsrfCookie.value);

      // Complete the login and let Sanctum attach the authenticated session cookies.
      const res = await ctx.post('/cabinet/v1/auth/login', {
        headers: {
          'X-XSRF-TOKEN': xsrfToken,
          'Content-Type': 'application/json',
        },
        data: {
          username,
          password,
          reCaptcha: '',
          remember: false,
        },
        timeout: 15_000,
      });

      if (!res.ok()) {
        const bodyText = await res.text();
        throw new Error(`Session login failed: ${res.status()} ${bodyText}`);
      }

      // Capture the authenticated cookies so they can be reused in browser contexts.
      const allCookies = await ctx.storageState();

      const result = {
        cookies: allCookies.cookies.map((c) => ({
          name: c.name,
          value: c.value,
          domain: c.domain,
          path: c.path,
          expires: c.expires,
          httpOnly: c.httpOnly,
          secure: c.secure,
          sameSite: c.sameSite,
        })),
      };

      sessionLoginCache.set(cacheKey, {
        cookies: result.cookies.map((cookie) => ({ ...cookie })),
      });

      return result;
    } finally {
      await ctx.dispose();
    }
  })();

  sessionLoginInflight.set(cacheKey, loginPromise);

  try {
    const result = await loginPromise;
    return {
      cookies: result.cookies.map((cookie) => ({ ...cookie })),
    };
  } finally {
    sessionLoginInflight.delete(cacheKey);
  }
}
