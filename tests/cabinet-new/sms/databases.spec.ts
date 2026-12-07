import { promises as fs } from 'fs';
import {
  test,
  DEFAULT_DB_PAYLOAD,
  createDatabaseAndAddPhone,
  ensureAtLeastOneDb,
  generateDbName,
  generatePhone,
  saveDownloadFile,
} from '../../../fixtures/databases-fixtures';
import { DatabasesCreatePage } from '../../../pages/cabinet-new/SMS/DatabasesCreatePage';
import type { DatabasesPage } from '../../../pages/cabinet-new/SMS/DatabasesPage';
import { DatabasesViewPage } from '../../../pages/cabinet-new/SMS/DatabasesViewPage';
import {
  addOneNumberToDb,
  createDatabase,
  deleteAllDatabases,
  getAllBases,
  getDbIdByName,
} from '../../../src/api/databases';
import { qase } from 'playwright-qase-reporter/playwright';

test.describe('SMS / Databases @sms @databases', () => {
  // ---------------------------------------------------------------------------
  // List
  // ---------------------------------------------------------------------------
  test.describe('List', () => {
    test.beforeEach(async ({ dbContext }) => {
      const { request, token } = dbContext;
      await ensureAtLeastOneDb(request, token);
    });

    test('GATUM-126 Verify empty state message', async ({ databasesPage, dbContext }) => {
      qase.id(126);
      const { request, token } = dbContext;
      await deleteAllDatabases(request, token);
      await databasesPage.reloadAndExpectLoaded();
      await databasesPage.expectEmptyState();
    });

    test('GATUM-127 Verify column sorting by ID', async ({ databasesPage }) => {
      qase.id(127);
      await databasesPage.expectSortToggle(databasesPage.idHeader);
    });

    test('GATUM-128 Verify column sorting by Name', async ({ databasesPage }) => {
      qase.id(128);
      await databasesPage.expectSortToggle(databasesPage.nameHeader);
    });

    test('GATUM-129 Verify column sorting by Congratulations', async ({ databasesPage }) => {
      qase.id(129);
      await databasesPage.expectSortToggle(databasesPage.birthdayHeader);
    });

    test('GATUM-131 Verify table pagination', async ({ databasesPage, dbContext }) => {
      qase.id(131);
      const { request, token } = dbContext;
      await deleteAllDatabases(request, token);
      for (let i = 0; i < 25; i++) {
        await createDatabase(request, token, {
          ...DEFAULT_DB_PAYLOAD,
          name_base: `AutoBase_${Date.now()}_${i}`,
        });
      }
      await databasesPage.reloadAndExpectLoaded();
      await databasesPage.clickPaginatorNext();
      await databasesPage.expectPaginatorHasMultiplePages();
    });

    test('GATUM-132 Clear filter button', async ({ databasesPage }) => {
      qase.id(132);
      await databasesPage.setPhone('123');
      await databasesPage.clickResetAndWaitReload();
      await databasesPage.expectPhoneInputValue('');
    });

    test('GATUM-134 Clear selected', async ({ databasesPage }) => {
      qase.id(134);
      const id = await databasesPage.getFirstRowId();
      await databasesPage.selectRowByIndex(0);

      const clearReqPromise = databasesPage.page.waitForRequest(
        (r) => r.url().includes(databasesPage.clearSelectedUrlPart) && r.method() === 'PATCH'
      );

      await databasesPage.clickClearSelected();
      await databasesPage.expectConfirmTitleContains('clear selected');
      await databasesPage.confirmClear();

      const clearReq = await clearReqPromise;
      const clearPayload = clearReq.postDataJSON() as { ids: number[] };
      await databasesPage.expectIdsContain(clearPayload.ids, id);

      await databasesPage.waitForAllBasesReload();
    });

    test('GATUM-135 Clear all', async ({ databasesPage }) => {
      qase.id(135);
      await databasesPage.selectRowByIndex(0);

      const clearAllReqPromise = databasesPage.page.waitForRequest(
        (r) => r.url().includes(databasesPage.clearAllUrlPart) && r.method() === 'PATCH'
      );

      await databasesPage.clickClearAll();
      await databasesPage.expectConfirmTitleContains('clear all');
      await databasesPage.confirmClearAll();

      await clearAllReqPromise;
      await databasesPage.waitForAllBasesReload();
    });

    test('GATUM-136 Delete all', async ({ databasesPage }) => {
      qase.id(136);
      await databasesPage.clickDeleteAllAndConfirmAndWait();
      await databasesPage.expectEmptyState();
    });
  });

  // ---------------------------------------------------------------------------
  // Create
  // ---------------------------------------------------------------------------
  test.describe('Create', () => {
    test('GATUM-142 Create valid database with variables', async ({ databasesPage, dbContext }) => {
      qase.id(142);
      const { request, token } = dbContext;
      await deleteAllDatabases(request, token);
      await databasesPage.reloadAndExpectLoaded();
      await databasesPage.clickCreate();

      const form = new DatabasesCreatePage(databasesPage.page);
      await form.expectLoaded();

      const name = generateDbName();
      await form.fillName(name);
      await form.setTime('00:00:00');
      await form.fillSender('Test');
      await form.setBirthdayCheckbox(true);
      await form.expandVariablesAccordion();
      await form.selectFirstVariable();
      await form.setMessage('Hello autotest #phone#');
      await form.clickSave();

      await databasesPage.open();
      await databasesPage.expectLoaded();
      await databasesPage.expectRowWithTextVisible(name);
    });

    test('GATUM-144 Create database with empty fields', async ({ databasesPage }) => {
      qase.id(144);
      await databasesPage.clickCreate();

      const form = new DatabasesCreatePage(databasesPage.page);
      await form.expectLoaded();
      await form.fillName('');
      await form.setMessage('Test message');
      await form.clickSave();
      await form.expectNameError('Name is required');
    });

    test('GATUM-145 Cancel creation', async ({ databasesPage }) => {
      qase.id(145);
      await databasesPage.clickCreate();

      const form = new DatabasesCreatePage(databasesPage.page);
      await form.expectLoaded();
      await form.clickCancel();

      await databasesPage.expectOnGroupsPage();
    });
  });

  // ---------------------------------------------------------------------------
  // View
  // ---------------------------------------------------------------------------
  test.describe('View', () => {
    let viewDbId: number;
    let viewDbName: string;

    test.beforeEach(async ({ databasesPage, dbContext }) => {
      const { request, token } = dbContext;
      viewDbName = generateDbName();
      await createDatabase(request, token, { ...DEFAULT_DB_PAYLOAD, name_base: viewDbName });
      viewDbId = await getDbIdByName(request, token, viewDbName);
      await databasesPage.reloadAndExpectLoaded();
      await databasesPage.openRowActionMenuById(viewDbId);
      await databasesPage.clickViewInRowActionMenu();

      const view = new DatabasesViewPage(databasesPage.page);
      await view.expectLoaded();
    });

    test('GATUM-147 Add one number', async ({ databasesPage }) => {
      qase.id(147);
      const phone = '380961234572';
      const view = new DatabasesViewPage(databasesPage.page);
      await view.addPhoneToBase(phone);
      await view.expectRowWithTextVisible(phone);
    });

    test('GATUM-148 Add one invalid number', async ({ databasesPage }) => {
      qase.id(148);
      const view = new DatabasesViewPage(databasesPage.page);
      await view.openAddPhoneDialog();
      await view.fillPhoneInAddDialog('not-a-phone');
      await view.clickAddPhoneInDialog();
      await view.expectPhoneValidationError('Phone number must be numeric');
    });

    test('GATUM-150 Delete selected', async ({ databasesPage, dbContext }) => {
      qase.id(150);
      const { request, token } = dbContext;
      const phone = generatePhone();
      await addOneNumberToDb(request, token, { id: viewDbId, phone });

      const view = new DatabasesViewPage(databasesPage.page);
      await view.reloadAndExpectLoaded();
      await view.waitIdle();
      await view.expectFirstRowVisible();
      await view.selectRowByIndex(0);

      await view.clickDeleteSelected();
      await view.confirmDeleteInDialog();
      await view.expectNoRowsWithText(phone);
    });

    test('GATUM-151 Check filters by phone', async ({ databasesPage, dbContext }) => {
      qase.id(151);
      const { request, token } = dbContext;
      const phoneA = '380961200001';
      const phoneB = '380961200002';
      await addOneNumberToDb(request, token, { id: viewDbId, phone: phoneA });
      await addOneNumberToDb(request, token, { id: viewDbId, phone: phoneB });

      const view = new DatabasesViewPage(databasesPage.page);
      await view.reloadAndExpectLoaded();

      await view.searchByPhone(phoneA);
      await view.expectRowWithTextVisible(phoneA);
      await view.expectNoRowsWithText(phoneB);
    });

    test('GATUM-152 Check sorting', async ({ databasesPage, dbContext }) => {
      qase.id(152);
      const { request, token } = dbContext;
      await addOneNumberToDb(request, token, {
        id: viewDbId,
        phone: '380961300001',
        name: 'Alice',
        surname: 'Zimmer',
        date_birth: '1990-01-01',
      });
      await addOneNumberToDb(request, token, {
        id: viewDbId,
        phone: '380961300002',
        name: 'Bob',
        surname: 'Anderson',
        date_birth: '1985-12-31',
      });

      const view = new DatabasesViewPage(databasesPage.page);
      await view.reloadAndExpectLoaded();

      await view.sortByName();
      await view.expectSortedByNameAsc();
      await view.sortByName();
      await view.expectSortedByNameDesc();

      await view.sortBySurname();
      await view.expectSortedBySurnameAsc();
      await view.sortBySurname();
      await view.expectSortedBySurnameDesc();

      await view.sortByDateBirth();
      await view.expectSortedByDateBirthAsc();
      await view.sortByDateBirth();
      await view.expectSortedByDateBirthDesc();
    });
  });

  // ---------------------------------------------------------------------------
  // Actions (row context menu)
  // ---------------------------------------------------------------------------
  test.describe('Actions', () => {
    let actionDbName: string;
    let actionDbId: number;
    let db: DatabasesPage;

    test.beforeEach(async ({ databasesPage, dbContext }) => {
      const { request, token } = dbContext;
      actionDbName = generateDbName();
      const phone = generatePhone();
      await createDatabaseAndAddPhone({ req: request, token, nameBase: actionDbName, phone });
      db = databasesPage;
      await databasesPage.reloadAndExpectLoaded();
      actionDbId = await getDbIdByName(request, token, actionDbName);
    });

    test('GATUM-310 View', async () => {
      qase.id(310);
      await db.openRowActionMenuById(actionDbId);
      await db.clickViewInRowActionMenu();

      const view = new DatabasesViewPage(db.page);
      await view.expectLoaded();
      await db.expectOnGroupViewPage(actionDbId);
      await view.expectPageTitle(actionDbName);
    });

    test('GATUM-138 Edit', async () => {
      qase.id(138);
      await db.openRowActionMenuById(actionDbId);
      await db.clickEditInRowActionMenu();

      const form = new DatabasesCreatePage(db.page);
      await form.expectPageTitleText(`Edit database ${actionDbName}`);
      await db.expectOnGroupEditPage(actionDbId);
    });

    test('GATUM-139 Export CSV', async () => {
      qase.id(139);
      const downloadPromise = db.page.waitForEvent('download');
      await db.openRowActionMenuById(actionDbId);
      await db.clickExportCsvInRowActionMenu();
      const download = await downloadPromise;

      const savePath = await saveDownloadFile(download, `db_${actionDbId}.csv`);
      const content = await fs.readFile(savePath, 'utf8');
      await db.expectCsvContentValid(content);
    });

    test('GATUM-140 Export XLSX', async () => {
      qase.id(140);
      const downloadPromise = db.page.waitForEvent('download');
      await db.openRowActionMenuById(actionDbId);
      await db.clickExportXlsxInRowActionMenu();
      const download = await downloadPromise;

      const savePath = await saveDownloadFile(download, `db_${actionDbId}.xlsx`);
      const buf = await fs.readFile(savePath);
      await db.expectXlsxBufferValid(buf);
    });

    test('GATUM-141 Delete one', async ({ dbContext }) => {
      qase.id(141);
      const { request, token } = dbContext;
      await deleteAllDatabases(request, token);

      const dbName = generateDbName();
      await createDatabaseAndAddPhone({
        req: request,
        token,
        nameBase: dbName,
        phone: '380961234571',
      });

      await db.open();
      await db.expectLoaded();
      const localDbId = await getDbIdByName(request, token, dbName);

      await db.openRowActionMenuById(localDbId);
      await db.clickDeleteInRowActionMenu();

      await db.expectConfirmTitleContains('delete');
      await db.confirmDelete();
      await db.waitForAllBasesReload();

      const all = await getAllBases(request, token);
      await db.expectDatabaseRemovedByName(all.models, dbName);
    });
  });
});
