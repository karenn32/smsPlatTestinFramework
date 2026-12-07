import { test, expect } from '../../../fixtures/feedback-fixtures';

test.describe('Feedback @feedback', () => {
  test('Submit with empty message shows validation error', async ({ feedbackPage }) => {
    await feedbackPage.clickSubmit();

    await feedbackPage.expectMessageError('The message field is required.');
  });

  test('Submit with valid message shows success toast', async ({ feedbackPage }) => {
    await feedbackPage.fillMessage('Automated test feedback — please ignore.');
    await feedbackPage.clickSubmit();

    await feedbackPage.expectSuccessToast();
  });
});
