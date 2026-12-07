import { test, expect } from '../../../fixtures/api-restapi-fixtures';
import { qase } from 'playwright-qase-reporter/playwright';
import { randomIp } from '../../../fixtures/utils/random';

test.describe('API / RESTAPI @api @restapi', () => {
  test.describe('Page Accessibility', () => {
    test('GATUM-795 Verify page is accessible and loaded', async ({ apiRestapiPage }) => {
      qase.id(795);
      await expect(apiRestapiPage.pageRoot).toBeVisible();
      await expect(apiRestapiPage.dlrCard).toBeVisible();
      await expect(apiRestapiPage.incomingCard).toBeVisible();
      await expect(apiRestapiPage.tokensBlock).toBeVisible();
      await expect(apiRestapiPage.exampleBlock).toBeVisible();
      await expect(apiRestapiPage.ipBlock).toBeVisible();
    });
  });

  test.describe('DLR Sending to Webhook', () => {
    test('GATUM-796 Verify save with invalid URL shows validation error', async ({
      apiRestapiPage,
    }) => {
      qase.id(796);
      await apiRestapiPage.setDlrUrl('not-a-valid-url');
      await apiRestapiPage.clickDlrSave();
      await apiRestapiPage.expectDlrError('Invalid URL format');
    });

    test('GATUM-797 Verify save with valid URL succeeds', async ({ apiRestapiPage }) => {
      qase.id(797);
      const originalUrl = await apiRestapiPage.getDlrInputValue();
      await apiRestapiPage.setDlrUrl('https://example.com/webhook');
      await apiRestapiPage.expectDlrSaveEnabled();
      await apiRestapiPage.clickDlrSave();
      await apiRestapiPage.waitIdle();
      await apiRestapiPage.expectNoDlrError();
      // restore original value
      if (originalUrl) {
        await apiRestapiPage.setDlrUrl(originalUrl);
        await apiRestapiPage.clickDlrSave();
        await apiRestapiPage.waitIdle();
      } else {
        await apiRestapiPage.setDlrUrl('');
        await apiRestapiPage.expectDlrSaveDisabled();
      }
    });
  });

  test.describe('Incoming SMS Sending to Webhook', () => {
    test('GATUM-798 Verify save with invalid URL shows validation error', async ({
      apiRestapiPage,
    }) => {
      qase.id(798);
      await apiRestapiPage.setIncomingUrl('not-a-valid-url');
      await apiRestapiPage.clickIncomingSave();
      await apiRestapiPage.expectIncomingError('Invalid URL format');
    });

    test('GATUM-799 Verify check response with invalid URL shows validation error', async ({
      apiRestapiPage,
    }) => {
      qase.id(799);
      await apiRestapiPage.setIncomingUrl('not-a-valid-url');
      await apiRestapiPage.clickIncomingCheckResponse();
      await apiRestapiPage.expectIncomingError();
    });

    test('GATUM-800 Verify save with valid URL succeeds', async ({ apiRestapiPage }) => {
      qase.id(800);
      const originalUrl = await apiRestapiPage.getIncomingInputValue();
      await apiRestapiPage.setIncomingUrl('https://example.com/incoming');
      await apiRestapiPage.expectIncomingSaveEnabled();
      await apiRestapiPage.clickIncomingSave();
      await apiRestapiPage.waitIdle();
      await apiRestapiPage.expectNoIncomingError();
      // restore original value
      if (originalUrl) {
        await apiRestapiPage.setIncomingUrl(originalUrl);
        await apiRestapiPage.clickIncomingSave();
        await apiRestapiPage.waitIdle();
      } else {
        await apiRestapiPage.setIncomingUrl('');
        await apiRestapiPage.expectIncomingSaveDisabled();
      }
    });
  });

  test.describe('API Tokens', () => {
    test('GATUM-801 Verify generate new token', async ({ apiRestapiPage }) => {
      qase.id(801);
      const reportBefore = await apiRestapiPage.getTokensPageReportText();
      const totalBefore = apiRestapiPage.parsePageReportTotal(reportBefore);
      await apiRestapiPage.clickGenerateToken();
      await expect
        .poll(
          async () => {
            const report = await apiRestapiPage.getTokensPageReportText();
            return apiRestapiPage.parsePageReportTotal(report);
          },
          { timeout: 10_000 }
        )
        .toBe(totalBefore + 1);
    });

    test('GATUM-802 Verify delete token', async ({ apiRestapiPage }) => {
      qase.id(802);
      const reportBefore = await apiRestapiPage.getTokensPageReportText();
      const totalBefore = apiRestapiPage.parsePageReportTotal(reportBefore);
      const lastIndex = (await apiRestapiPage.getTokensCount()) - 1;
      await apiRestapiPage.clickDeleteToken(lastIndex);
      await apiRestapiPage.waitIdle();
      await expect
        .poll(
          async () => {
            const report = await apiRestapiPage.getTokensPageReportText();
            return apiRestapiPage.parsePageReportTotal(report);
          },
          { timeout: 10_000 }
        )
        .toBe(totalBefore - 1);
    });

    test('GATUM-803 Verify tokens pagination report', async ({ apiRestapiPage }) => {
      qase.id(803);
      const report = await apiRestapiPage.getTokensPageReportText();
      expect(report).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);
    });

    test('GATUM-804 Verify example shows first token', async ({ apiRestapiPage }) => {
      qase.id(804);
      const firstToken = await apiRestapiPage.getTokenCellText(0);
      const exampleToken = await apiRestapiPage.getExampleTokenText();
      expect(exampleToken).toBe(firstToken);
    });
  });

  test.describe('API IP', () => {
    test('GATUM-805 Verify add IP', async ({ apiRestapiPage }) => {
      qase.id(805);
      const countBefore = await apiRestapiPage.getIpCount();
      const ip = randomIp();
      await apiRestapiPage.addIp(ip);
      await expect
        .poll(async () => apiRestapiPage.getIpCount(), { timeout: 10_000 })
        .toBe(countBefore + 1);
    });

    test('GATUM-806 Verify delete IP', async ({ apiRestapiPage }) => {
      qase.id(806);
      const countBefore = await apiRestapiPage.getIpCount();
      const lastIndex = countBefore - 1;
      await apiRestapiPage.clickDeleteIp(lastIndex);
      await apiRestapiPage.waitIdle();
      await expect
        .poll(async () => apiRestapiPage.getIpCount(), { timeout: 10_000 })
        .toBe(countBefore - 1);
    });

    test('GATUM-807 Verify add IP dialog validation with invalid IP', async ({
      apiRestapiPage,
    }) => {
      qase.id(807);
      await apiRestapiPage.clickAddIp();
      await apiRestapiPage.fillAddIpDialog('invalid-ip');
      await apiRestapiPage.submitAddIpDialog();
      await apiRestapiPage.expectAddIpDialogError();
    });

    test('GATUM-808 Verify add IP dialog validation with empty input', async ({
      apiRestapiPage,
    }) => {
      qase.id(808);
      await apiRestapiPage.clickAddIp();
      await apiRestapiPage.fillAddIpDialog('');
      await apiRestapiPage.submitAddIpDialog();
      await apiRestapiPage.expectAddIpDialogError();
    });

    test('GATUM-809 Verify add duplicate IP shows error', async ({ apiRestapiPage }) => {
      qase.id(809);
      const existingIp = await apiRestapiPage.getIpCellText(0);
      await apiRestapiPage.clickAddIp();
      await apiRestapiPage.fillAddIpDialog(existingIp);
      await apiRestapiPage.submitAddIpDialog();
      await apiRestapiPage.expectAddIpDialogError('The ip has already been taken.');
    });

    test('GATUM-810 Verify IP pagination report', async ({ apiRestapiPage }) => {
      qase.id(810);
      const report = await apiRestapiPage.getIpPageReportText();
      expect(report).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);
    });
  });
});
