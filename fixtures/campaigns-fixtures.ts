import { cabinetPageFixture, expect, test as cabinetTest, type APIRequestContext } from './cabinet-fixtures';
import { CampaignsPage } from '../pages/cabinet-new/Traffic/CampaignsPage';
import { seedCampaigns, type SeededCampaign } from './helpers/campaigns-seed';

type CampaignsFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  seededCampaigns: SeededCampaign[];
  campaignsPage: CampaignsPage;
};

export const test = cabinetTest.extend<CampaignsFixtures>({
  seededCampaigns: [
    async ({ cabinetRequest, cabinetToken }, use) => {
      const seeded = await seedCampaigns(cabinetRequest, cabinetToken, 3);
      await use(seeded);
    },
    { scope: 'test' },
  ],

  campaignsPage: cabinetPageFixture(CampaignsPage, {
    afterLoaded: async (campaignsPage) => {
      await campaignsPage.reloadAndWaitTable();
    },
  }),
});

export { expect };

export type { APIRequestContext, Page } from '@playwright/test';
