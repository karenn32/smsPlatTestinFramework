import { test, expect } from '../../../fixtures/compose-fixtures';
import { randomPhone } from '../../../fixtures/utils/random';
import { qase } from 'playwright-qase-reporter';

test.describe('SMS / Compose @sms @compose', () => {
  test('GATUM-86 Create valid campaign with 10 phone numbers', async ({ composePage, page }) => {
    qase.id(86);
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const campaignName = `AUTO-SMS Campaign ${timestamp}`;

    await composePage.setCampaignName(campaignName);

    const phones = Array.from({ length: 10 }, () => randomPhone()).join('\n');
    await composePage.setPhoneList(phones);

    const message = `Automated test message ${timestamp}`;
    await composePage.setMessage(message);

    const sendResponseP = page.waitForResponse(
      (r) => r.url().includes('/send/sms') && r.status() === 223,
      { timeout: 30_000 }
    );
    await composePage.clickSend();
    const sendResponse = await sendResponseP;
    expect(sendResponse.ok()).toBeTruthy();

    await composePage.waitForToast('Messages successfully added to the queue');
  });

  test('GATUM-85 Required fields validation @sms @compose', async ({ composePage }) => {
    qase.id(85);

    await composePage.clearRequiredFieldsForValidation();
    await composePage.clickSend();

    await composePage.expectCampaignNameErrorEquals('The SMS Campaign field is required.');
    await composePage.expectPhoneListErrorEquals('You must select base or enter the phone!');
    await composePage.expectSmsErrorEquals('The Message field is required.');
    await composePage.waitForToast('Validation failed', 5_000);
  });

  test('GATUM-87 Create valid campaign with phones from DB @sms @compose', async ({
    composePage,
  }) => {
    qase.id(87);
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const campaignName = `AUTO-SMS Campaign ${timestamp}`;

    await composePage.setCampaignName(campaignName);
    await composePage.selectBaseByName('baseTestForAuto');

    const message = `Automated test message ${timestamp}`;
    await composePage.setMessage(message);

    await composePage.waitForSendResponse();
    await composePage.waitForToast('Messages successfully added to the queue');
  });

  test('GATUM-89 Create campaign with variables @sms @compose', async ({ composePage }) => {
    qase.id(89);
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const campaignName = `AUTO-SMS Variables Campaign ${timestamp}`;

    await composePage.setCampaignName(campaignName);

    const phones = Array.from({ length: 1 }, () => randomPhone()).join('\n');
    await composePage.setPhoneList(phones);

    await composePage.setMessage('');

    await composePage.selectVariablesByNames(['Phone', 'Last Name', 'Gender']);
    await composePage.expectSmsTextEquals('#phone##last_name##gender#');

    await composePage.waitForSendResponse();
    await composePage.waitForToast('Messages successfully added to the queue');
  });

  test('GATUM-441 Resend button fills form from previous campaign @sms @compose', async ({
    composePage,
  }) => {
    qase.id(441);
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const campaignName = `AUTO-Resend Test ${timestamp}`;
    const baseName = 'baseTestForAuto';
    const message = `Resend test message ${timestamp}`;

    await composePage.setCampaignName(campaignName);
    await composePage.selectBaseByName(baseName);
    await composePage.setMessage(message);

    await composePage.waitForSendResponse();
    await composePage.waitForToast('Messages successfully added to the queue');

    await composePage.clickReset();

    await composePage.waitForCampaignInList(campaignName);
    await composePage.clickResendForCampaign(campaignName);
    await composePage.expectMessageEquals(message);
    await composePage.expectBaseSelected(baseName);
  });

  test('GATUM-320 Time fields match profile timezone @sms @compose', async ({
    composePage,
    setTimezone,
    restoreTimezone,
  }) => {
    qase.id(320);
    const timezonesToTest = [
      { iana: 'Europe/Berlin', offsetMinutes: 120 },
      { iana: 'America/Atikokan', offsetMinutes: -300 },
    ];

    for (const { iana, offsetMinutes } of timezonesToTest) {
      try {
        await setTimezone(iana);
        await composePage.open();
        await composePage.expectLoaded();
        await composePage.expectTimesMatchTimezone(offsetMinutes);
      } finally {
        await restoreTimezone();
      }
    }
  });
});
