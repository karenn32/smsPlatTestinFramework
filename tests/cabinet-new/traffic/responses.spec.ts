import { test, expect } from '../../../fixtures/mysql-fixtures';
import { qase } from 'playwright-qase-reporter/playwright';
import { openStateSmppAsLoggedIn } from '../../../fixtures/utils/state-smpp';
import { openSmppPartsAsLoggedIn } from '../../../fixtures/utils/smpp-parts';
import { openStateRestapiAsLoggedIn } from '../../../fixtures/utils/state-restapi';
import { openDlrsApiAsLoggedIn } from '../../../fixtures/utils/dlrs-api';

test.beforeAll(async ({ mysqlExecSqlFile }) => {
  test.setTimeout(5 * 60_000);
  await mysqlExecSqlFile('sql/responses_dump.sql');
});

test.describe('Traffic / Responses (DB seed) @traffic @responses', () => {
  test('DB has seeded rows', async ({ mysqlQuery }) => {
    const dbRows = await mysqlQuery<Array<{ db: string | null }>>('SELECT DATABASE() AS db');
    const currentDb = dbRows?.[0]?.db ?? null;

    const [api] = await mysqlQuery<Array<{ cnt: number }>>(
      'SELECT COUNT(*) AS cnt FROM sms_state_api'
    );
    const [rest] = await mysqlQuery<Array<{ cnt: number }>>(
      'SELECT COUNT(*) AS cnt FROM sms_state_restapi'
    );
    const [smpp] = await mysqlQuery<Array<{ cnt: number }>>(
      'SELECT COUNT(*) AS cnt FROM sms_state_smpp'
    );

    console.log({ currentDb, api: api?.cnt, rest: rest?.cnt, smpp: smpp?.cnt });

    expect(currentDb).toBeTruthy();
    expect(api.cnt).toBeGreaterThan(0);
    expect(rest.cnt).toBeGreaterThan(0);
    expect(smpp.cnt).toBeGreaterThan(0);
  });
});

test.describe('Traffic / Responses / State SMPP @traffic @responses', () => {
  test('GATUM-477 Verify page is accessible and loaded', async ({ page }) => {
    qase.id(477);
    await openStateSmppAsLoggedIn(page);
  });

  test.describe('Sorting & Pagination', () => {
    test('GATUM-478 Verify sorting by ID works', async ({ page }) => {
      qase.id(478);
      const stateSmppPage = await openStateSmppAsLoggedIn(page);

      await stateSmppPage.sortById();
      await stateSmppPage.expectSortedByIdAsc();
      await stateSmppPage.sortById();
      await stateSmppPage.expectSortedByIdDesc();
    });

    test('GATUM-479 Verify sorting by Phone works', async ({ page }) => {
      qase.id(479);
      const stateSmppPage = await openStateSmppAsLoggedIn(page);

      await stateSmppPage.sortByPhone();
      await stateSmppPage.expectSortedByPhoneAsc();
      await stateSmppPage.sortByPhone();
      await stateSmppPage.expectSortedByPhoneDesc();
    });

    test('GATUM-480 Verify sorting by Content works', async ({ page }) => {
      qase.id(480);
      const stateSmppPage = await openStateSmppAsLoggedIn(page);

      await stateSmppPage.sortByContent();
      await stateSmppPage.expectSortedByContentAsc();
      await stateSmppPage.sortByContent();
      await stateSmppPage.expectSortedByContentDesc();
    });

    test('GATUM-481 Verify sorting by Time works', async ({ page }) => {
      qase.id(481);
      const stateSmppPage = await openStateSmppAsLoggedIn(page);

      await stateSmppPage.sortByTimeSubmit();
      await stateSmppPage.expectSortedByTimeSubmitAsc();
      await stateSmppPage.sortByTimeSubmit();
      await stateSmppPage.expectSortedByTimeSubmitDesc();
    });

    test('GATUM-482 Verify pagination works', async ({ page }) => {
      qase.id(482);
      const stateSmppPage = await openStateSmppAsLoggedIn(page);

      const report1 = await stateSmppPage.pageReport.innerText();
      expect(report1).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);

      const firstIdPage1 = await stateSmppPage.getFirstRowId();

      await expect(stateSmppPage.nextPageBtn).toBeVisible();
      await expect(stateSmppPage.nextPageBtn).toBeEnabled();
      await stateSmppPage.goToNextPage();
      await stateSmppPage.expectHasRows();

      await expect
        .poll(async () => (await stateSmppPage.pageReport.innerText()).trim())
        .toMatch(/Showing\s+21-\d+\s+of\s+\d+/);

      const firstIdPage2 = await stateSmppPage.getFirstRowId();
      expect(firstIdPage2).not.toEqual(firstIdPage1);

      await expect(stateSmppPage.prevPageBtn).toBeVisible();
      await expect(stateSmppPage.prevPageBtn).toBeEnabled();
      await stateSmppPage.goToPrevPage();

      await expect
        .poll(async () => (await stateSmppPage.pageReport.innerText()).trim())
        .toMatch(/Showing\s+1-\d+\s+of\s+\d+/);
    });
  });

  test.describe('Filtering', () => {
    test('GATUM-483 Verify search by Sender', async ({ page }) => {
      qase.id(483);
      const stateSmppPage = await openStateSmppAsLoggedIn(page);

      const firstSender = await stateSmppPage.getFirstRowSender();
      const searchTerm = firstSender.substring(0, Math.min(5, firstSender.length));

      await stateSmppPage.setSender(searchTerm);
      await stateSmppPage.clickSearch();
      await stateSmppPage.expectHasRows();

      const resultSender = await stateSmppPage.getFirstRowSender();
      expect(resultSender.toLowerCase()).toContain(searchTerm.toLowerCase());
    });

    test('GATUM-484 Verify search by Phone', async ({ page }) => {
      qase.id(484);
      const stateSmppPage = await openStateSmppAsLoggedIn(page);

      const firstPhone = await stateSmppPage.getFirstRowPhone();
      const searchTerm = firstPhone;

      await stateSmppPage.setPhone(searchTerm);
      await stateSmppPage.clickSearch();
      await stateSmppPage.expectHasRows();

      const resultPhone = await stateSmppPage.getFirstRowPhone();
      expect(resultPhone).toContain(searchTerm);
    });

    test('GATUM-485 Verify search by Content', async ({ page }) => {
      qase.id(485);
      const stateSmppPage = await openStateSmppAsLoggedIn(page);

      const firstContent = await stateSmppPage.getFirstRowContent();
      const words = firstContent.split(' ').filter((w: string) => w.length > 3);
      const searchTerm = words[0] || firstContent.substring(0, 5);

      await stateSmppPage.setContent(searchTerm);
      await stateSmppPage.clickSearch();
      await stateSmppPage.expectHasRows();

      const resultContent = await stateSmppPage.getFirstRowContent();
      expect(resultContent.toLowerCase()).toContain(searchTerm.toLowerCase());
    });

    test('GATUM-486 Clear filter button', async ({ page }) => {
      qase.id(486);
      const stateSmppPage = await openStateSmppAsLoggedIn(page);

      await stateSmppPage.setSender('Lucy');
      await stateSmppPage.setPhone('336');
      await stateSmppPage.setContent('code');

      await stateSmppPage.clickSearch();
      await stateSmppPage.clickReset();

      await stateSmppPage.expectFiltersCleared();
    });
  });
});

test.describe('Traffic / Responses / SMPP Parts @traffic @responses', () => {
  test('GATUM-487 Verify page is accessible and loaded', async ({ page }) => {
    qase.id(487);
    await openSmppPartsAsLoggedIn(page);
  });

  test.describe('Sorting & Pagination', () => {
    test('GATUM-488 Verify sorting by ID State works', async ({ page }) => {
      qase.id(488);
      const smppPartsPage = await openSmppPartsAsLoggedIn(page);

      await smppPartsPage.ensureSortedByIdState('asc');
      await smppPartsPage.ensureSortedByIdState('desc');
    });

    test('GATUM-489 Verify sorting by Sequence works', async ({ page }) => {
      qase.id(489);
      const smppPartsPage = await openSmppPartsAsLoggedIn(page);

      await smppPartsPage.ensureSortedBySequence('asc');
      await smppPartsPage.ensureSortedBySequence('desc');
    });

    test('GATUM-490 Verify sorting by Created At works', async ({ page }) => {
      qase.id(490);
      const smppPartsPage = await openSmppPartsAsLoggedIn(page);

      await smppPartsPage.ensureSortedByCreatedAt('asc');
      await smppPartsPage.ensureSortedByCreatedAt('desc');
    });

    test('GATUM-491 Verify pagination works', async ({ page }) => {
      qase.id(491);
      const smppPartsPage = await openSmppPartsAsLoggedIn(page);

      const report1 = await smppPartsPage.pageReport.innerText();
      expect(report1).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);

      const page1 = await smppPartsPage.getCurrentPageNumber();
      expect(page1).toBe(1);

      await expect(smppPartsPage.nextPageBtn).toBeVisible();
      await expect(smppPartsPage.nextPageBtn).toBeEnabled();
      await smppPartsPage.goToNextPage();
      await smppPartsPage.expectHasRows();

      await expect
        .poll(async () => (await smppPartsPage.pageReport.innerText()).trim())
        .toMatch(/Showing\s+21-\d+\s+of\s+\d+/);

      await expect.poll(async () => await smppPartsPage.getCurrentPageNumber()).toBe(2);

      await expect(smppPartsPage.prevPageBtn).toBeVisible();
      await expect(smppPartsPage.prevPageBtn).toBeEnabled();
      await smppPartsPage.goToPrevPage();

      await expect
        .poll(async () => (await smppPartsPage.pageReport.innerText()).trim())
        .toMatch(/Showing\s+1-\d+\s+of\s+\d+/);

      await expect.poll(async () => await smppPartsPage.getCurrentPageNumber()).toBe(1);
    });
  });

  test.describe('Filtering', () => {
    test('GATUM-523 Verify search by Phone', async ({ page }) => {
      qase.id(523);
      const smppPartsPage = await openSmppPartsAsLoggedIn(page);

      const firstPhone = await smppPartsPage.getFirstRowPhone();
      const searchTerm = firstPhone;

      await smppPartsPage.setPhone(searchTerm);
      await smppPartsPage.clickSearch();
      await smppPartsPage.expectHasRows();

      const resultPhone = await smppPartsPage.getFirstRowPhone();
      expect(resultPhone).toContain(searchTerm);
    });

    test('GATUM-524 Verify search by Sender', async ({ page }) => {
      qase.id(524);
      const smppPartsPage = await openSmppPartsAsLoggedIn(page);

      const firstSender = await smppPartsPage.getFirstRowSender();
      const searchTerm = firstSender.substring(0, Math.min(5, firstSender.length));

      await smppPartsPage.setSender(searchTerm);
      await smppPartsPage.clickSearch();
      await smppPartsPage.expectHasRows();

      const resultSender = await smppPartsPage.getFirstRowSender();
      expect(resultSender.toLowerCase()).toContain(searchTerm.toLowerCase());
    });

    test('GATUM-525 Verify search by Sequence', async ({ page }) => {
      qase.id(525);
      const smppPartsPage = await openSmppPartsAsLoggedIn(page);

      const firstSequence = await smppPartsPage.getFirstRowSequence();
      const searchTerm = firstSequence;

      await smppPartsPage.setSequence(searchTerm);
      await smppPartsPage.clickSearch();
      await smppPartsPage.expectHasRows();

      const resultSequence = await smppPartsPage.getFirstRowSequence();
      expect(resultSequence).toContain(searchTerm);
    });

    test('GATUM-526 Clear filter button', async ({ page }) => {
      qase.id(526);
      const smppPartsPage = await openSmppPartsAsLoggedIn(page);

      await smppPartsPage.setPhone('336');
      await smppPartsPage.setSender('Lucy');
      await smppPartsPage.setSequence('1');

      await smppPartsPage.clickSearch();
      await smppPartsPage.clickReset();

      await smppPartsPage.expectFiltersCleared();
    });
  });
});

test.describe('Traffic / Responses / State REST API @traffic @responses', () => {
  test('GATUM-492 Verify page is accessible and loaded', async ({ page }) => {
    qase.id(492);
    await openStateRestapiAsLoggedIn(page);
  });

  test.describe('Sorting & Pagination', () => {
    test('GATUM-493 Verify sorting by ID works', async ({ page }) => {
      qase.id(493);
      const stateRestapiPage = await openStateRestapiAsLoggedIn(page);

      await stateRestapiPage.sortById();
      await stateRestapiPage.expectSortedByIdAsc();
      await stateRestapiPage.sortById();
      await stateRestapiPage.expectSortedByIdDesc();
    });

    test('GATUM-494 Verify sorting by Phone works', async ({ page }) => {
      qase.id(494);
      const stateRestapiPage = await openStateRestapiAsLoggedIn(page);

      await stateRestapiPage.sortByPhone();
      await stateRestapiPage.expectSortedByPhoneAsc();
      await stateRestapiPage.sortByPhone();
      await stateRestapiPage.expectSortedByPhoneDesc();
    });

    test('GATUM-495 Verify sorting by Time Change State works', async ({ page }) => {
      qase.id(495);
      const stateRestapiPage = await openStateRestapiAsLoggedIn(page);

      await stateRestapiPage.sortByTimeChangeState();
      await stateRestapiPage.expectSortedByTimeChangeStateAsc();
      await stateRestapiPage.sortByTimeChangeState();
      await stateRestapiPage.expectSortedByTimeChangeStateDesc();
    });

    test('GATUM-496 Verify pagination works', async ({ page }) => {
      qase.id(496);
      const stateRestapiPage = await openStateRestapiAsLoggedIn(page);

      const report1 = await stateRestapiPage.pageReport.innerText();
      expect(report1).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);

      const firstIdPage1 = await stateRestapiPage.getFirstRowId();

      await expect(stateRestapiPage.nextPageBtn).toBeVisible();
      await expect(stateRestapiPage.nextPageBtn).toBeEnabled();
      await stateRestapiPage.goToNextPage();
      await stateRestapiPage.expectHasRows();

      await expect
        .poll(async () => (await stateRestapiPage.pageReport.innerText()).trim())
        .toMatch(/Showing\s+21-\d+\s+of\s+\d+/);

      const firstIdPage2 = await stateRestapiPage.getFirstRowId();
      expect(firstIdPage2).not.toEqual(firstIdPage1);

      await expect(stateRestapiPage.prevPageBtn).toBeVisible();
      await expect(stateRestapiPage.prevPageBtn).toBeEnabled();
      await stateRestapiPage.goToPrevPage();

      await expect
        .poll(async () => (await stateRestapiPage.pageReport.innerText()).trim())
        .toMatch(/Showing\s+1-\d+\s+of\s+\d+/);
    });
  });
});

test.describe('Traffic / Responses / DLRs API @traffic @responses', () => {
  test('GATUM-497 Verify page is accessible and loaded', async ({ page }) => {
    qase.id(497);
    await openDlrsApiAsLoggedIn(page);
  });

  test.describe('Sorting & Pagination', () => {
    test('GATUM-498 Verify sorting by ID works', async ({ page }) => {
      qase.id(498);
      const dlrsApiPage = await openDlrsApiAsLoggedIn(page);

      await dlrsApiPage.sortById();
      await dlrsApiPage.expectSortedByIdAsc();
      await dlrsApiPage.sortById();
      await dlrsApiPage.expectSortedByIdDesc();
    });

    test('GATUM-499 Verify sorting by Phone works', async ({ page }) => {
      qase.id(499);
      const dlrsApiPage = await openDlrsApiAsLoggedIn(page);

      await dlrsApiPage.ensureSortedByPhone('asc');
      await dlrsApiPage.ensureSortedByPhone('desc');
    });

    //TBD - this test is flaky, needs investigation and probably page code adjustments to be more test-friendly
    test.skip('GATUM-500 Verify sorting by Content works', async ({ page }) => {
      qase.id(500);
      const dlrsApiPage = await openDlrsApiAsLoggedIn(page);

      await dlrsApiPage.ensureSortedByContent('desc');
      await dlrsApiPage.ensureSortedByContent('asc');
    });

    test('GATUM-501 Verify sorting by Time works', async ({ page }) => {
      qase.id(501);
      const dlrsApiPage = await openDlrsApiAsLoggedIn(page);

      await dlrsApiPage.sortByTimeSubmit();
      await dlrsApiPage.expectSortedByTimeSubmitAsc();
      await dlrsApiPage.sortByTimeSubmit();
      await dlrsApiPage.expectSortedByTimeSubmitDesc();
    });

    test('GATUM-502 Verify pagination works', async ({ page }) => {
      qase.id(502);
      const dlrsApiPage = await openDlrsApiAsLoggedIn(page);

      const report1 = await dlrsApiPage.pageReport.innerText();
      expect(report1).toMatch(/Showing\s+\d+-\d+\s+of\s+\d+/);

      const firstIdPage1 = await dlrsApiPage.getFirstRowId();

      await expect(dlrsApiPage.nextPageBtn).toBeVisible();
      await expect(dlrsApiPage.nextPageBtn).toBeEnabled();
      await dlrsApiPage.goToNextPage();
      await dlrsApiPage.expectHasRows();

      await expect
        .poll(async () => (await dlrsApiPage.pageReport.innerText()).trim())
        .toMatch(/Showing\s+21-\d+\s+of\s+\d+/);

      const firstIdPage2 = await dlrsApiPage.getFirstRowId();
      expect(firstIdPage2).not.toEqual(firstIdPage1);

      await expect(dlrsApiPage.prevPageBtn).toBeVisible();
      await expect(dlrsApiPage.prevPageBtn).toBeEnabled();
      await dlrsApiPage.goToPrevPage();

      await expect
        .poll(async () => (await dlrsApiPage.pageReport.innerText()).trim())
        .toMatch(/Showing\s+1-\d+\s+of\s+\d+/);
    });
  });

  test.describe('Filtering', () => {
    test('GATUM-503 Verify search by Sender', async ({ page }) => {
      qase.id(503);
      const dlrsApiPage = await openDlrsApiAsLoggedIn(page);

      const firstSender = await dlrsApiPage.getFirstRowSender();
      const searchTerm = firstSender.substring(0, Math.min(5, firstSender.length));

      await dlrsApiPage.setSender(searchTerm);
      await dlrsApiPage.clickSearch();
      await dlrsApiPage.expectHasRows();

      const resultSender = await dlrsApiPage.getFirstRowSender();
      expect(resultSender.toLowerCase()).toContain(searchTerm.toLowerCase());
    });

    test('GATUM-504 Verify search by Phone', async ({ page }) => {
      qase.id(504);
      const dlrsApiPage = await openDlrsApiAsLoggedIn(page);

      const firstPhone = await dlrsApiPage.getFirstRowPhone();
      const searchTerm = firstPhone;

      await dlrsApiPage.setPhone(searchTerm);
      await dlrsApiPage.clickSearch();
      await dlrsApiPage.expectHasRows();

      const resultPhone = await dlrsApiPage.getFirstRowPhone();
      expect(resultPhone).toContain(searchTerm);
    });

    test('GATUM-505 Verify search by Content', async ({ page }) => {
      qase.id(505);
      const dlrsApiPage = await openDlrsApiAsLoggedIn(page);

      const firstContent = await dlrsApiPage.getFirstRowContent();
      const words = firstContent.split(/\s+/).filter((w: string) => w.length > 3);
      const searchTerm = words[0] || firstContent.substring(0, 5);

      await dlrsApiPage.setContent(searchTerm);
      await dlrsApiPage.clickSearch();
      await dlrsApiPage.expectHasRows();

      const resultContent = await dlrsApiPage.getFirstRowContent();
      expect(resultContent.toLowerCase()).toContain(searchTerm.toLowerCase());
    });

    test('GATUM-506 Clear filter button', async ({ page }) => {
      qase.id(506);
      const dlrsApiPage = await openDlrsApiAsLoggedIn(page);

      await dlrsApiPage.setSender('Lucy');
      await dlrsApiPage.setPhone('336');
      await dlrsApiPage.setContent('code');

      await dlrsApiPage.clickSearch();
      await dlrsApiPage.clickReset();

      await dlrsApiPage.expectFiltersCleared();
    });
  });
});
