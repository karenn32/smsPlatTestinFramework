import type { APIRequestContext } from '@playwright/test';
import { EmailDatabasesPage } from '../pages/cabinet-new/Email/EmailDatabasesPage';
import { getAllBases, getNumbers } from '../src/api/databases';
import { cabinetPageFixture, expect, test as cabinetTest } from './cabinet-fixtures';

type ExistingEmailDatabaseRecord = {
  databaseName: string;
  phone: string;
  email: string;
};

type EmailDatabasesFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  emailDatabasesPage: EmailDatabasesPage;
  existingEmailDatabaseRecord: ExistingEmailDatabaseRecord;
};

export const test = cabinetTest.extend<EmailDatabasesFixtures>({
  emailDatabasesPage: cabinetPageFixture(EmailDatabasesPage, {
    afterLoaded: async (emailDatabasesPage) => {
      await emailDatabasesPage.expectHasRows();
    },
  }),

  existingEmailDatabaseRecord: async ({ cabinetRequest, cabinetToken }, use) => {
    const bases = await getAllBases(cabinetRequest, cabinetToken);

    for (const base of bases.models ?? []) {
      if (!base.numbers_count) continue;

      const records = await getNumbers(cabinetRequest, cabinetToken, base.id_base);
      const record = (
        records.models as Array<{ phone: number | string; email?: string | null }>
      ).find((item) => String(item.phone) !== '' && Boolean(item.email));

      if (record?.email) {
        await use({
          databaseName: String(base.name_base ?? base.name ?? ''),
          phone: String(record.phone),
          email: record.email,
        });
        return;
      }
    }

    throw new Error('Existing email database record with Phone and Email was not found');
  },
});

export { expect };
export type { ExistingEmailDatabaseRecord };
