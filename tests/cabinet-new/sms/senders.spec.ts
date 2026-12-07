import { test, expect } from '../../../fixtures/senders-fixtures';
import {
  cleanupSendersByOriginators,
  makeNumericSender15,
} from '../../../fixtures/helpers/senders';
import { createSenderFast } from '../../../src/api/senders';
import { qase } from 'playwright-qase-reporter/playwright';

test.describe('SMS / Senders @sms @senders', () => {
  const createdSenderNames: string[] = [];
  test.afterAll(async () => {
    test.setTimeout(180_000);
    await cleanupSendersByOriginators(createdSenderNames);
  });

  test.describe('Create & Delete', () => {
    test('GATUM-442 Create sender and delete it from list @sms @senders', async ({ sendersPage }) => {
      qase.id(442);
      const senderName = makeNumericSender15();
      createdSenderNames.push(senderName);

      await sendersPage.addSender(senderName);
      await expect.poll(async () => sendersPage.isSenderPresent(senderName)).toBeTruthy();

      await sendersPage.deleteSenderByName(senderName);
      await expect.poll(async () => sendersPage.isSenderPresent(senderName)).toBeFalsy();
    });
  });

  test.describe('Validation', () => {
    test('GATUM-443 Should show required error when sender is empty @sms @senders', async ({ sendersPage }) => {
      qase.id(443);
      await sendersPage.setSender('');
      await sendersPage.clickCreate();

      await sendersPage.expectSenderValidationError('The sender is required');
    });

    test('GATUM-444 Should reject numeric sender with less than 3 digits @sms @senders', async ({
      sendersPage,
    }) => {
      qase.id(444);
      await sendersPage.setSender('12');
      await sendersPage.clickCreate();

      await sendersPage.expectSenderValidationError('The sender format is invalid');
    });

    test('GATUM-445 Should reject numeric sender with more than 15 digits @sms @senders', async ({
      sendersPage,
    }) => {
      qase.id(445);
      await sendersPage.setSender('1234567890123456'); // 16 digits
      await sendersPage.clickCreate();

      await sendersPage.expectSenderValidationError('This sender already exists');
    });

    test('GATUM-446 Should accept numeric sender with 3 digits @sms @senders', async ({ sendersPage }) => {
      qase.id(446);
      const senderName = '123';
      createdSenderNames.push(senderName);

      await sendersPage.addSender(senderName);
      await expect.poll(async () => sendersPage.isSenderPresent(senderName)).toBeTruthy();
    });

    test('GATUM-447 Should accept numeric sender with 15 digits @sms @senders', async ({ sendersPage }) => {
      qase.id(447);
      const senderName = makeNumericSender15();
      createdSenderNames.push(senderName);

      await sendersPage.addSender(senderName);
      await expect.poll(async () => sendersPage.isSenderPresent(senderName)).toBeTruthy();
    });

    test('GATUM-448 Should reject numeric sender with + symbol @sms @senders', async ({ sendersPage }) => {
      qase.id(448);
      await sendersPage.setSender('+1234567890');
      await sendersPage.clickCreate();

      await sendersPage.expectSenderValidationError('The sender format is invalid');
    });

    test('GATUM-449 Should reject alphanumeric sender with less than 3 characters @sms @senders', async ({
      sendersPage,
    }) => {
      qase.id(449);
      await sendersPage.setSender('AB');
      await sendersPage.clickCreate();

      await sendersPage.expectSenderValidationError('The sender format is invalid');
    });

    test('GATUM-450 Should reject alphanumeric sender with more than 11 characters @sms @senders', async ({
      sendersPage,
    }) => {
      qase.id(450);
      await sendersPage.setSender('ABCDEFGHIJKL'); // 12 characters
      await sendersPage.clickCreate();

      await sendersPage.expectSenderValidationError('The sender format is invalid');
    });

    test('GATUM-451 Should accept alphanumeric sender with 3 characters @sms @senders', async ({
      sendersPage,
    }) => {
      qase.id(451);
      const senderName = 'ABC';
      createdSenderNames.push(senderName);

      await sendersPage.addSender(senderName);
      await expect.poll(async () => sendersPage.isSenderPresent(senderName)).toBeTruthy();
    });

    test('GATUM-452 Should accept alphanumeric sender with 11 characters @sms @senders', async ({
      sendersPage,
    }) => {
      qase.id(452);
      const senderName = 'ABCDEFGHIJK'; // 11 characters
      createdSenderNames.push(senderName);

      await sendersPage.addSender(senderName);
      await expect.poll(async () => sendersPage.isSenderPresent(senderName)).toBeTruthy();
    });

    test('GATUM-453 Should reject alphanumeric sender with special characters @sms @senders', async ({
      sendersPage,
    }) => {
      qase.id(453);
      await sendersPage.setSender('Test@123');
      await sendersPage.clickCreate();

      await sendersPage.expectSenderValidationError('The sender format is invalid');
    });

    test('GATUM-454 Should reject alphanumeric sender with spaces @sms @senders', async ({ sendersPage }) => {
      qase.id(454);
      await sendersPage.setSender('Test Name');
      await sendersPage.clickCreate();

      await sendersPage.expectSenderValidationError('The sender format is invalid');
    });

    test('GATUM-455 Should accept mixed alphanumeric sender @sms @senders', async ({ sendersPage }) => {
      qase.id(455);
      const senderName = 'Test123';
      createdSenderNames.push(senderName);

      await sendersPage.addSender(senderName);
      await expect.poll(async () => sendersPage.isSenderPresent(senderName)).toBeTruthy();
    });

    test('GATUM-456 Should reject invalid sender name (alphanumeric > 12) @sms @senders', async ({
      sendersPage,
    }) => {
      qase.id(456);
      const invalid = 'a'.repeat(13);

      await sendersPage.setSender(invalid);
      await sendersPage.clickCreate();

      await expect(sendersPage.senderInputError).toBeVisible();
      await expect
        .poll(async () => sendersPage.isSenderPresent(invalid), { timeout: 3_000 })
        .toBeFalsy();
    });
  });

  test.describe('Pagination', () => {
    test('GATUM-159 Verify table pagination @sms @senders', async ({
      sendersPage,
      page,
      cabinetToken,
      cabinetRequest,
    }) => {
      qase.id(159);
      const runId13 = String(Date.now()).replace(/\D/g, '').slice(-13).padStart(13, '0');
      const names = Array.from({ length: 25 }, (_, i) => makeNumericSender15(runId13, String(i)));

      createdSenderNames.push(...names);

      await Promise.all(names.map((n) => createSenderFast(cabinetRequest, cabinetToken, n)));

      await page.reload();
      await sendersPage.expectLoaded();

      await expect
        .poll(async () => sendersPage.paginatorPageButtons.count(), { timeout: 10_000 })
        .toBeGreaterThanOrEqual(2);

      await expect(sendersPage.tableRows.first()).toBeVisible();

      const firstRowIdBefore = await sendersPage.getRowIdByIndex(0);
      await sendersPage.expectActivePage(1);

      await sendersPage.goToNextPage();

      await sendersPage.expectActivePage(2);
      const firstRowIdAfter = await sendersPage.getRowIdByIndex(0);
      expect(firstRowIdAfter).not.toEqual(firstRowIdBefore);
    });
  });
});
