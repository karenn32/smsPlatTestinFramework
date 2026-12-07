import { test, expect } from '../../../fixtures/api-get-fixtures';
import { qase } from 'playwright-qase-reporter/playwright';
import { randomIp } from '../../../fixtures/utils/random';

test.describe('API / GET @api @get', () => {
  test.describe('Page Accessibility', () => {
    test('GATUM-777 Verify page is accessible and loaded', async ({ apiGetPage }) => {
      qase.id(777);
      await expect(apiGetPage.pageRoot).toBeVisible();
      await expect(apiGetPage.dlrSendingBlock).toBeVisible();
      await expect(apiGetPage.incomingSmsSendingBlock).toBeVisible();
      await expect(apiGetPage.tokensBlock).toBeVisible();
      await expect(apiGetPage.ipBlock).toBeVisible();
      await expect(apiGetPage.urlExampleBlock).toBeVisible();
    });
  });

  test.describe('DLR Sending to Webhook', () => {
    test('GATUM-778 Verify save with invalid URL shows validation error', async ({
      apiGetPage,
    }) => {
      qase.id(778);
      await apiGetPage.setDlrSendingUrl('not-a-valid-url');
      await apiGetPage.clickDlrSendingSave();
      await apiGetPage.expectDlrSendingError('Invalid URL format');
    });

    test('GATUM-779 Verify check response with invalid URL shows validation error', async ({
      apiGetPage,
    }) => {
      qase.id(779);
      await apiGetPage.setDlrSendingUrl('not-a-valid-url');
      await apiGetPage.clickDlrSendingCheckResponse();
      await apiGetPage.expectDlrSendingError();
    });

    test('GATUM-780 Verify save with valid URL succeeds', async ({ apiGetPage }) => {
      qase.id(780);
      const originalUrl = await apiGetPage.getDlrSendingInputValue();
      await apiGetPage.setDlrSendingUrl('https://example.com/webhook');
      await apiGetPage.clickDlrSendingSave();
      await apiGetPage.waitIdle();
      await apiGetPage.expectNoDlrSendingError();
      // restore original value
      await apiGetPage.setDlrSendingUrl(originalUrl);
      await apiGetPage.clickDlrSendingSave();
      await apiGetPage.waitIdle();
    });
  });

  test.describe('Incoming SMS Sending to Webhook', () => {
    test('GATUM-781 Verify save with invalid URL shows validation error', async ({
      apiGetPage,
    }) => {
      qase.id(781);
      await apiGetPage.setIncomingSmsSendingUrl('not-a-valid-url');
      await apiGetPage.clickIncomingSmsSendingSave();
      await apiGetPage.expectIncomingSmsSendingError('Invalid URL format');
    });

    test('GATUM-782 Verify check response with invalid URL shows validation error', async ({
      apiGetPage,
    }) => {
      qase.id(782);
      await apiGetPage.setIncomingSmsSendingUrl('not-a-valid-url');
      await apiGetPage.clickIncomingSmsSendingCheckResponse();
      await apiGetPage.expectIncomingSmsSendingError();
    });

    test('GATUM-783 Verify save with valid URL succeeds', async ({ apiGetPage }) => {
      qase.id(783);
      const originalUrl = await apiGetPage.getIncomingSmsSendingInputValue();
      await apiGetPage.setIncomingSmsSendingUrl('https://example.com/incoming');
      await apiGetPage.clickIncomingSmsSendingSave();
      await apiGetPage.waitIdle();
      await apiGetPage.expectNoIncomingSmsSendingError();
      // restore original value
      await apiGetPage.setIncomingSmsSendingUrl(originalUrl);
      await apiGetPage.clickIncomingSmsSendingSave();
      await apiGetPage.waitIdle();
    });
  });

  test.describe('API Tokens', () => {
    test('GATUM-784 Verify generate new token', async ({ apiGetPage }) => {
      qase.id(784);
      const countBefore = await apiGetPage.getTokensCount();
      await apiGetPage.clickGenerateToken();
      await expect
        .poll(async () => apiGetPage.getTokensCount(), { timeout: 10_000 })
        .toBe(countBefore + 1);
    });

    test('GATUM-785 Verify delete token', async ({ apiGetPage }) => {
      qase.id(785);
      const countBefore = await apiGetPage.getTokensCount();
      const lastIndex = countBefore - 1;
      await apiGetPage.clickDeleteToken(lastIndex);
      await apiGetPage.waitIdle();
      await expect
        .poll(async () => apiGetPage.getTokensCount(), { timeout: 10_000 })
        .toBe(countBefore - 1);
    });

    test('GATUM-786 Verify tokens pagination report', async ({ apiGetPage }) => {
      qase.id(786);
      const report = await apiGetPage.getTokensPageReportText();
      expect(report).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);
    });

    test('GATUM-787 Verify URL example shows first token', async ({ apiGetPage }) => {
      qase.id(787);
      const firstToken = await apiGetPage.getTokenCellText(0);
      const exampleToken = await apiGetPage.getUrlExampleTokenText();
      expect(exampleToken).toBe(firstToken);
    });
  });

  test.describe('API IP', () => {
    test('GATUM-788 Verify add IP', async ({ apiGetPage }) => {
      qase.id(788);
      const countBefore = await apiGetPage.getIpCount();
      const ip = randomIp();
      await apiGetPage.addIp(ip);
      await expect
        .poll(async () => apiGetPage.getIpCount(), { timeout: 10_000 })
        .toBe(countBefore + 1);
    });

    test('GATUM-789 Verify delete IP', async ({ apiGetPage }) => {
      qase.id(789);
      const countBefore = await apiGetPage.getIpCount();
      const lastIndex = countBefore - 1;
      await apiGetPage.clickDeleteIp(lastIndex);
      await apiGetPage.waitIdle();
      await expect
        .poll(async () => apiGetPage.getIpCount(), { timeout: 10_000 })
        .toBe(countBefore - 1);
    });

    test('GATUM-790 Verify add IP dialog validation with invalid IP', async ({ apiGetPage }) => {
      qase.id(790);
      await apiGetPage.clickAddIp();
      await apiGetPage.fillAddIpDialog('invalid-ip');
      await apiGetPage.submitAddIpDialog();
      await apiGetPage.expectAddIpDialogError();
    });

    test('GATUM-791 Verify add IP dialog validation with empty input', async ({ apiGetPage }) => {
      qase.id(791);
      await apiGetPage.clickAddIp();
      await apiGetPage.fillAddIpDialog('');
      await apiGetPage.submitAddIpDialog();
      await apiGetPage.expectAddIpDialogError();
    });

    test('GATUM-792 Verify add duplicate IP shows error', async ({ apiGetPage }) => {
      qase.id(792);
      const existingIp = await apiGetPage.getIpCellText(0);
      await apiGetPage.clickAddIp();
      await apiGetPage.fillAddIpDialog(existingIp);
      await apiGetPage.submitAddIpDialog();
      await apiGetPage.expectAddIpDialogError('The ip has already been taken.');
    });

    test('GATUM-793 Verify column sorting by IP', async ({ apiGetPage }) => {
      qase.id(793);
      await apiGetPage.sortByIp();
      await apiGetPage.expectIpSortedAsc();
      await apiGetPage.sortByIp();
      await apiGetPage.expectIpSortedDesc();
    });

    test('GATUM-794 Verify IP pagination report', async ({ apiGetPage }) => {
      qase.id(794);
      const report = await apiGetPage.getIpPageReportText();
      expect(report).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);
    });
  });
});
