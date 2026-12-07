import { cabinetPageFixture, expect, test as cabinetTest, type APIRequestContext } from './cabinet-fixtures';
import { ComposePage } from '../pages/cabinet-new/SMS/ComposePage';
import { getProfile, updateTimezone } from '../src/api/profile';

type ComposeFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  composePage: ComposePage;
  setTimezone: (timezone: string) => Promise<void>;
  restoreTimezone: () => Promise<void>;
};

let originalTimezone: string | null = null;

export const test = cabinetTest.extend<ComposeFixtures>({
  composePage: cabinetPageFixture(ComposePage),

  setTimezone: async ({ cabinetRequest, cabinetToken }, use) => {
    const fn = async (timezone: string) => {
      if (originalTimezone === null) {
        const profile = await getProfile(cabinetRequest, cabinetToken);
        originalTimezone = profile.profile.time_zone;
      }
      await updateTimezone(cabinetRequest, cabinetToken, timezone);
    };
    await use(fn);
  },

  restoreTimezone: async ({ cabinetRequest, cabinetToken }, use) => {
    const fn = async () => {
      if (originalTimezone !== null) {
        await updateTimezone(cabinetRequest, cabinetToken, originalTimezone);
        originalTimezone = null;
      }
    };
    await use(fn);
  },
});

export { expect };

export type { APIRequestContext, Page } from '@playwright/test';
