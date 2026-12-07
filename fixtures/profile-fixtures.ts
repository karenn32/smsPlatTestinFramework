import { cabinetPageFixture, expect, test as cabinetTest, type APIRequestContext } from './cabinet-fixtures';
import { getProfile } from '../src/api/profile';
import type { ProfileData } from '../src/types/profile.types';
import { loginViaApiAndSetCookies } from './utils/auth';
import { ProfilePage } from '../pages/cabinet-new/Setting/ProfilePage';
import { EditProfilePage } from '../pages/cabinet-new/Setting/EditProfilePage';

type ProfileFixtures = {
  cabinetToken: string;
  cabinetRequest: APIRequestContext;
  profileData: ProfileData;
  profilePage: ProfilePage;
  editProfilePage: EditProfilePage;
};

export const test = cabinetTest.extend<ProfileFixtures>({
  profileData: async ({ cabinetRequest, cabinetToken }, use) => {
    const response = await getProfile(cabinetRequest, cabinetToken);
    await use(response.profile);
  },

  profilePage: cabinetPageFixture(ProfilePage),

  editProfilePage: async ({ page }, use) => {
    const profilePage = new ProfilePage(page);
    const editProfilePage = new EditProfilePage(page);

    await loginViaApiAndSetCookies(page.context());

    await profilePage.open();
    await profilePage.expectLoaded();
    await profilePage.editButton.click();
    await editProfilePage.expectLoaded();

    await use(editProfilePage);
  },
});

export { expect };
