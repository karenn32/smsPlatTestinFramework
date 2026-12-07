import { test, expect } from '../../../fixtures/whatsapp-send-fixtures';

const phoneAccountName = 'Sempico Solutions';
const templateName = 'autotests_dont_delete - MARKETING';
const previewTemplate = {
  body: 'This is a main text',
  buttons: ['Text of the url button'],
} as const;
const paidRecipientPhone = '4917626430387';

test.describe('WhatsApp / Send @whatsapp-compose', () => {
  test('Required fields validation @whatsapp-validation', async ({ whatsappSendPage }) => {
    await whatsappSendPage.clearForm();
    await whatsappSendPage.clickSend();

    await whatsappSendPage.expectCampaignNameError('The name field is required.');
    await whatsappSendPage.expectPhoneError('The Phone field is required.');
    await whatsappSendPage.expectTemplateError('The Template field is required.');
    await whatsappSendPage.expectPhoneListError('You must select base or enter the phone!');
    await whatsappSendPage.waitForToast('Validation failed', 5_000);
  });

  test('Preview reflects selected template and entered values @whatsapp-preview', async ({
    whatsappSendPage,
  }) => {
    await whatsappSendPage.clearForm();

    const campaignName = `AUTO-WA Preview ${Date.now()}`;

    await whatsappSendPage.setCampaignName(campaignName);
    await whatsappSendPage.selectPhone(phoneAccountName);
    await whatsappSendPage.selectTemplate(templateName);
    await whatsappSendPage.setPhoneList('+380983333333');

    await whatsappSendPage.expectPreviewImageVisible();
    await whatsappSendPage.expectPreviewBody(previewTemplate.body);
    await whatsappSendPage.expectPreviewFooterHidden();
    await whatsappSendPage.expectPreviewButtons([...previewTemplate.buttons]);

    await expect(whatsappSendPage.campaignNameInput).toHaveValue(campaignName);
    await expect(whatsappSendPage.templateSelectLabel).toContainText(templateName);
    await expect(whatsappSendPage.phoneListTextarea).toHaveValue('+380983333333');
  });

  test('Send one paid WhatsApp message to fixed number @whatsapp-paid', async ({
    whatsappSendPage,
  }) => {
    test.skip(
      process.env.RUN_PAID_WHATSAPP_SEND !== '1',
      'Paid WhatsApp send is disabled by default. Set RUN_PAID_WHATSAPP_SEND=1 to enable this test.'
    );

    const campaignName = `AUTO-WA Paid ${Date.now()}`;

    await whatsappSendPage.setCampaignName(campaignName);
    await whatsappSendPage.selectPhone(phoneAccountName);
    await whatsappSendPage.selectTemplate(templateName);
    await whatsappSendPage.setStartDate('2026-05-20');
    await whatsappSendPage.setStartFrom('21:08');
    await whatsappSendPage.setStartTo('21:08');
    await whatsappSendPage.setPhoneList(paidRecipientPhone);

    await whatsappSendPage.clickSend();

    await whatsappSendPage.waitForToast('Messages successfully added to the queue');
    await whatsappSendPage.waitForCampaignInLastCampaigns(campaignName, 15_000);
  });
});
