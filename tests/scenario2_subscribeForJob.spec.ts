// tests/scenario2_subscribeForJob.spec.ts
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { JobsPage } from '../pages/JobsPage';
import { JobsIkeaPage } from '../pages/JobsIkeaPage';

test('Scenario 2: Subscribe for a job', async ({ page }) => {
  const homePage = new HomePage(page);
  const jobsPage = new JobsPage(page);
  const jobsIkeaPage = new JobsIkeaPage(page);
  const uniqueEmail = `test_${Date.now()}@mail.com`;

  await test.step('Open IKEA website and navigate to Jobs', async () => {
    await homePage.goto();
    await homePage.clickAcceptCookies();
    await homePage.clickJobsTab();
  });

  await test.step('Navigate to available jobs list', async () => {
    await jobsPage.navigateToAvailableJobsList();
    await jobsIkeaPage.clickAcceptCookies();
  });

  await test.step('Fill in email in subscription block', async () => {
    await jobsIkeaPage.fillEmail(uniqueEmail);
  });

  await test.step('Select category and add it', async () => {
    await jobsIkeaPage.selectCategory('eCommerce');
  });

  await test.step('Fill in location and select from dropdown', async () => {
    await jobsIkeaPage.fillAndSelectLocation('Poland');
  });

  await test.step('Add job alert', async () => {
    await jobsIkeaPage.clickAddJobAlertButton();
  });

  await test.step('Sign up and verify confirmation message', async () => {
    await jobsIkeaPage.clickSignUpButton();
    await expect(jobsIkeaPage.confirmationMessage).toBeVisible();
  });
});