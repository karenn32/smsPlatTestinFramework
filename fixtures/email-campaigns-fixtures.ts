import { EmailCampaignsPage } from '../pages/cabinet-new/Email/EmailCampaignsPage';
import { cabinetPageFixture, expect, test as cabinetTest } from './cabinet-fixtures';

type EmailCampaignsFixtures = {
  emailCampaignsPage: EmailCampaignsPage;
};

export const test = cabinetTest.extend<EmailCampaignsFixtures>({
  emailCampaignsPage: cabinetPageFixture(EmailCampaignsPage, {
    afterLoaded: async (emailCampaignsPage) => {
      await emailCampaignsPage.expectHasRows();
    },
  }),
});

export { expect };
