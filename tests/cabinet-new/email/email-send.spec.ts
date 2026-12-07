import { test, expect } from '../../../fixtures/email-send-fixtures';
import { qase } from 'playwright-qase-reporter/playwright';

const templateName = 'Welcome';

function randomEmail(): string {
  return `autotest-${Date.now()}-${Math.floor(Math.random() * 1000)}@example.com`;
}

test.describe('Email / Send @email @email-send', () => {
  test('GATUM-811 Create valid campaign with email list', async ({ emailSendPage }) => {
    qase.id(811);
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const campaignName = `AUTO-Email Campaign ${timestamp}`;
    const emails = Array.from({ length: 3 }, () => randomEmail()).join('\n');

    await emailSendPage.setCampaignName(campaignName);
    await emailSendPage.selectTemplate(templateName);
    await emailSendPage.setFromName('Autotest');
    await emailSendPage.setFromEmail(`notify-${Date.now()}`);
    await emailSendPage.setEmailList(emails);

    await emailSendPage.waitForSendResponse();
    await emailSendPage.waitForToast('Successfully');
  });

  test('GATUM-812 Required fields validation @email @email-send', async ({ emailSendPage }) => {
    qase.id(812);

    await emailSendPage.setCampaignName('');
    await emailSendPage.setFromEmail('');
    await emailSendPage.setEmailList('');
    await emailSendPage.clickSend();

    await emailSendPage.expectCampaignNameError('The name field is required.');
    await emailSendPage.expectTemplateError('The Template field is required.');
    await emailSendPage.expectFromEmailError('The Sender email name field is required.');
    await emailSendPage.expectEmailListError('You must select base or enter the emails!');
    await emailSendPage.waitForToast('Validation failed', 5_000);
  });

  test('GATUM-813 Create valid campaign with collection @email @email-send', async ({
    emailSendPage,
  }) => {
    qase.id(813);
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const campaignName = `AUTO-Email Collection Campaign ${timestamp}`;
    const collectionName = await emailSendPage.getFirstIncludedCollectionName();

    await emailSendPage.setCampaignName(campaignName);
    await emailSendPage.selectTemplate(templateName);
    await emailSendPage.setFromName('Autotest');
    await emailSendPage.setFromEmail(`notify-${Date.now()}`);
    await emailSendPage.selectIncludedCollectionByName(collectionName);

    await emailSendPage.waitForSendResponse();
    await emailSendPage.waitForToast('Messages successfully added to the queue');
  });

  test('GATUM-814 Selected Welcome template is displayed @email @email-send', async ({
    emailSendPage,
  }) => {
    qase.id(814);

    await emailSendPage.selectTemplate(templateName);
    await emailSendPage.expectTemplateSelected(templateName);
    await expect(emailSendPage.templateSelectLabel).toContainText(templateName);
  });
});
