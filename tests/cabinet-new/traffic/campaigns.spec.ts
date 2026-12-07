import { test, expect } from '../../../fixtures/campaigns-fixtures';
import { qase } from 'playwright-qase-reporter/playwright';
import type { CampaignsPage } from '../../../pages/cabinet-new/Traffic/CampaignsPage';

const MAX_SEARCH_ATTEMPTS = 5;

test.describe('Traffic / SMS Campaigns @traffic @campaigns', () => {
  let campaignsPage: CampaignsPage;

  test.beforeEach(async ({ campaignsPage: fixture }) => {
    campaignsPage = fixture;
  });

  async function resetAndEnsureRows(): Promise<void> {
    await campaignsPage.clickReset();
    await campaignsPage.waitForRows({ min: 1, timeoutMs: 30_000 });
  }

  /**
   * Retry a search flow with page reload between attempts.
   * Seeded data may not be immediately available in the table/dropdowns.
   */
  async function searchWithRetry(
    action: () => Promise<void>,
    maxAttempts = MAX_SEARCH_ATTEMPTS
  ): Promise<void> {
    let lastError: unknown;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        await action();
        return;
      } catch (e) {
        lastError = e;
        if (attempt < maxAttempts) {
          await campaignsPage.page.reload();
          await campaignsPage.expectLoaded();
          await campaignsPage.waitForRows({ min: 1, timeoutMs: 30_000 });
        }
      }
    }
    throw lastError;
  }

  test('GATUM-466 Verify page is accessible and loaded', async () => {
    qase.id(466);
    await campaignsPage.expectLoaded();
    await expect(campaignsPage.filtersRoot).toBeVisible();
    await expect(campaignsPage.tableRoot).toBeVisible();
  });

  test('GATUM-467 Verify search by Campaign name', async ({ seededCampaigns }) => {
    qase.id(467);
    const target = seededCampaigns[0];

    await searchWithRetry(async () => {
      await resetAndEnsureRows();

      await campaignsPage.selectCampaignName(target.deliveryName);
      await campaignsPage.clickSearch();
      await campaignsPage.waitForRows({ min: 1, timeoutMs: 60_000 });

      const uiName = await campaignsPage.getCellTextByRowIndex(
        0,
        campaignsPage.tableColumns.campaignName + 1
      );
      expect(uiName).toContain(target.deliveryName);
    });
  });

  test('GATUM-468 Verify search by Text', async ({ seededCampaigns }) => {
    qase.id(468);
    const target = seededCampaigns[0];
    const searchTerm = target.text.split(' ').pop()!;

    await searchWithRetry(async () => {
      await resetAndEnsureRows();

      await campaignsPage.setText(searchTerm);
      await campaignsPage.clickSearch();
      await campaignsPage.waitForRows({ min: 1, timeoutMs: 60_000 });

      const resultText = await campaignsPage.getCellTextByRowIndex(
        0,
        campaignsPage.tableColumns.text + 1
      );
      expect(resultText.toLowerCase()).toContain(searchTerm.toLowerCase());
    });
  });

  test('GATUM-469 Verify search by Sender', async ({ seededCampaigns }) => {
    qase.id(469);
    const target = seededCampaigns[0];

    await searchWithRetry(async () => {
      await resetAndEnsureRows();

      await campaignsPage.setSender(target.sender);
      await campaignsPage.clickSearch();
      await campaignsPage.waitForRows({ min: 1, timeoutMs: 60_000 });

      const resultSender = await campaignsPage.getCellTextByRowIndex(
        0,
        campaignsPage.tableColumns.sender + 1
      );
      expect(resultSender.toLowerCase()).toContain(target.sender.toLowerCase());
    });
  });

  test('GATUM-470 Verify search by Step', async ({ seededCampaigns }) => {
    qase.id(470);
    await searchWithRetry(async () => {
      await resetAndEnsureRows();

      await campaignsPage.selectStep('Ready');
      await campaignsPage.clickSearch();
      await campaignsPage.waitForRows({ min: 1, timeoutMs: 60_000 });

      const count = await campaignsPage.tableRows.count();
      for (let i = 0; i < Math.min(count, 10); i++) {
        const step = await campaignsPage.getCellTextByRowIndex(
          i,
          campaignsPage.tableColumns.step + 1
        );
        expect(step).toBe('Ready');
      }
    });
  });

  test('GATUM-471 Verify sorting by Campaign name', async ({ seededCampaigns }) => {
    qase.id(471);
    await resetAndEnsureRows();
    await campaignsPage.setText('AUTO_CAMP_TEXT');
    await campaignsPage.clickSearch();
    await campaignsPage.waitForRows({ min: 1, timeoutMs: 30_000 });
    await campaignsPage.sortByCampaignName();
    await campaignsPage.expectSortedByCampaignNameDesc();
    await campaignsPage.sortByCampaignName();
    await campaignsPage.expectSortedByCampaignNameAsc();
  });

  test('GATUM-472 Verify sorting by Text', async ({ seededCampaigns }) => {
    qase.id(472);
    await resetAndEnsureRows();
    await campaignsPage.sortByText();
    await campaignsPage.expectSortedByTextAsc();
    await campaignsPage.sortByText();
    await campaignsPage.expectSortedByTextDesc();
  });

  test('GATUM-473 Verify sorting by Sender', async ({ seededCampaigns }) => {
    qase.id(473);
    await resetAndEnsureRows();
    await campaignsPage.sortBySender();
    await campaignsPage.expectSortedBySenderAsc();
    await campaignsPage.sortBySender();
    await campaignsPage.expectSortedBySenderDesc();
  });

  test('GATUM-474 Verify sorting by Count SMS', async ({ seededCampaigns }) => {
    qase.id(474);
    await resetAndEnsureRows();
    await campaignsPage.sortByCountSms();
    await campaignsPage.expectSortedByCountSmsAsc();
    await campaignsPage.sortByCountSms();
    await campaignsPage.expectSortedByCountSmsDesc();
  });

  test('GATUM-475 Verify sorting by Step', async ({ seededCampaigns }) => {
    qase.id(475);
    await resetAndEnsureRows();
    await campaignsPage.sortByStep();
    await campaignsPage.expectSortedByStepAsc();
    await campaignsPage.sortByStep();
    await campaignsPage.expectSortedByStepDesc();
  });
});
