import { test } from '../../../fixtures/whatsapp-flows-fixtures';

test.describe('WhatsApp / Flows @whatsapp-flows', () => {
  test('Flows page displays filters and table data @whatsapp-flows', async ({
    whatsappFlowsPage,
  }) => {
    await whatsappFlowsPage.expectSummaryDisplayed();
  });

  test('Meta flows button opens manager flows page with data @whatsapp-flows', async ({
    whatsappFlowsPage,
    whatsappMetaFlowsPage,
  }) => {
    await whatsappFlowsPage.openMetaFlows();
    await whatsappMetaFlowsPage.expectLoaded();
    await whatsappMetaFlowsPage.expectSummaryDisplayed();
  });
});
