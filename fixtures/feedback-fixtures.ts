import { cabinetPageFixture, expect, test as cabinetTest } from './cabinet-fixtures';
import { FeedbackPage } from '../pages/cabinet-new/FeedbackPage';

type FeedbackFixtures = {
  feedbackPage: FeedbackPage;
};

export const test = cabinetTest.extend<FeedbackFixtures>({
  feedbackPage: cabinetPageFixture(FeedbackPage),
});

export { expect };
