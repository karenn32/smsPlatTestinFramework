import { test, expect } from '../../../fixtures/profile-fixtures';
import { qase } from 'playwright-qase-reporter/playwright';

test.describe('Setting / Profile @settings @profile', () => {
  test.describe('Profile view', () => {
    test('Verify all profile info matches API response', async ({ profilePage, profileData }) => {
      await profilePage.expectLoaded();
      await profilePage.expectProfileFieldsVisible();
      await profilePage.expectTableLabels();

      expect(await profilePage.getFullName()).toBe(profileData.name);
      expect(await profilePage.getMobilePhone()).toBe(String(profileData.phone));
      expect(await profilePage.getEmailForNotifications()).toBe(profileData.e_mail);
      expect(await profilePage.getEmailForPriceUpdates()).toBe(profileData.e_mail_pu);
      expect(await profilePage.getEmailForBilling()).toBe(profileData.e_mail_billing);

      if (profileData.company_name) {
        expect(await profilePage.getCompany()).toBe(profileData.company_name);
      }

      await expect(profilePage.editButton).toBeVisible();
      await expect(profilePage.changePasswordButton).toBeVisible();
      await expect(profilePage.enable2FAButton).toBeVisible();
    });
  });

  test.describe('Profile edit and validation', () => {
    test('Verify edit form fields and labels are displayed', async ({ editProfilePage }) => {
      await editProfilePage.expectLoaded();
      await editProfilePage.expectFormTitleText('My account');
      await editProfilePage.expectFormFieldLabels();

      await expect(editProfilePage.timezoneInput).toBeVisible();
      await expect(editProfilePage.companyNameInput).toBeVisible();
      await expect(editProfilePage.nameInput).toBeVisible();
      await expect(editProfilePage.emailInput).toBeVisible();
      await expect(editProfilePage.phoneInput).toBeVisible();
      await expect(editProfilePage.smallBalanceInput).toBeVisible();
      await expect(editProfilePage.billingEmailInput).toBeVisible();
      await expect(editProfilePage.puEmailInput).toBeVisible();
      await expect(editProfilePage.saveButton).toBeVisible();
      await expect(editProfilePage.cancelButton).toBeVisible();
    });

    test('Verify required field validation messages', async ({ editProfilePage }) => {
      await editProfilePage.fillName('');
      await editProfilePage.fillEmail('');
      await editProfilePage.fillPhone('');
      await editProfilePage.fillSmallBalance('');

      await editProfilePage.clickSave();

      await editProfilePage.expectNameErrorText('Enter your full name');
      await editProfilePage.expectEmailErrorText('Enter your email address');
      await editProfilePage.expectPhoneErrorText('Enter your phone number');
      await editProfilePage.expectSmallBalanceErrorText(
        'Set the low balance notification threshold'
      );
    });

    test('Verify phone validation for 7-16 digits', async ({ editProfilePage }) => {
      await editProfilePage.fillName('Autotest User');
      await editProfilePage.fillEmail('autotest@example.com');
      await editProfilePage.fillSmallBalance('50');

      await editProfilePage.fillPhone('123456');
      await editProfilePage.clickSave();
      await editProfilePage.expectPhoneErrorText(
        'Phone number must contain between 7 and 16 digits'
      );

      await editProfilePage.fillPhone('380501234567');
      await editProfilePage.clickSave();
      await editProfilePage.expectPhoneErrorHidden();
    });

    test('Verify email accepts multiple addresses separated by comma', async ({
      editProfilePage,
    }) => {
      await editProfilePage.fillName('Autotest User');
      await editProfilePage.fillPhone('380501234567');
      await editProfilePage.fillSmallBalance('50');

      await editProfilePage.fillEmail('notify1@example.com, notify2@example.com');

      const profilePage = await editProfilePage.saveAndGetProfilePage();

      await editProfilePage.expectEmailErrorHidden();
      expect(await profilePage.getEmailForNotifications()).toBe(
        'notify1@example.com, notify2@example.com'
      );
    });

    test('Verify cancel returns to profile page', async ({ editProfilePage }) => {
      await editProfilePage.expectCancelRedirectsToProfile();
    });
  });
});
