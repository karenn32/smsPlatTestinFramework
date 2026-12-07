import { test, expect } from '../../../fixtures/prices-fixtures';
import { qase } from 'playwright-qase-reporter/playwright';

test.describe('Finance / Prices @finance @prices', () => {
  test('GATUM-529 Verify page is accessible and loaded', async ({ pricesPage }) => {
    qase.id(529);

    await pricesPage.expectLoaded();
    await expect(pricesPage.tableRoot).toBeVisible();
    await expect(pricesPage.filtersPanel).toBeVisible();
  });

  test.describe('Sorting', () => {
    test('GATUM-532 Verify sorting by Destination works', async ({ pricesPage }) => {
      qase.id(532);

      await pricesPage.expectHasRows();

      await pricesPage.sortByDestination();
      await pricesPage.expectSortedByDestinationAsc();

      await pricesPage.sortByDestination();
      await pricesPage.expectSortedByDestinationDesc();
    });

    test('GATUM-533 Verify sorting by Billing works', async ({ pricesPage }) => {
      qase.id(533);

      await pricesPage.expectHasRows();

      await pricesPage.sortByBilling();
      await pricesPage.expectSortedByBillingAsc();

      await pricesPage.sortByBilling();
      await pricesPage.expectSortedByBillingDesc();
    });

    test('GATUM-534 Verify sorting by Price works', async ({ pricesPage }) => {
      qase.id(534);

      await pricesPage.expectHasRows();

      await pricesPage.sortByPrice();
      await pricesPage.expectSortedByPriceAsc();

      await pricesPage.sortByPrice();
      await pricesPage.expectSortedByPriceDesc();
    });
  });

  test.describe('Filtering', () => {
    test('GATUM-530 Verify search by Directions works', async ({ pricesPage }) => {
      qase.id(530);

      await pricesPage.expectHasRows();

      const firstDestination = await pricesPage.getFirstRowDestination();
      await pricesPage.selectDirection(firstDestination);
      await pricesPage.clickSearch();
      await pricesPage.expectFilteredRows();
    });

    test('GATUM-531 Verify search by SMS type works', async ({ pricesPage }) => {
      qase.id(531);

      await pricesPage.expectHasRows();

      const firstSmsType = await pricesPage.getFirstRowSmsType();
      await pricesPage.selectSmsType(firstSmsType);
      await pricesPage.clickSearch();
      await pricesPage.expectFilteredRows();
    });
  });
});
