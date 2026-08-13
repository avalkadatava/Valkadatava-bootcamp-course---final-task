import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { JobsPage } from '../pages/JobsPage';
import { JobsIkeaPage } from '../pages/JobsIkeaPage';
import { SearchResultPage } from '../pages/SearchResultPage';
import { JobsDetailsPage } from '../pages/JobsDetailsPage';

test('Scenario 1: Search for a job', async ({ page }) => {
  const homePage = new HomePage(page);
  const jobsPage = new JobsPage(page);
  const jobsIkeaPage = new JobsIkeaPage(page);
  const searchResultPage = new SearchResultPage(page);
  const jobsDetailsPage = new JobsDetailsPage(page);

  await test.step('Open IKEA website and navigate to Jobs', async () => {
    await homePage.goto();
    await homePage.clickAcceptCookies();
    await homePage.clickJobsTab();
  });

  await test.step('Search for Manager position', async () => {
    await jobsPage.navigateToAvailableJobsList();
    await jobsIkeaPage.clickAcceptCookies();
    await jobsIkeaPage.fillSearchInput('Manager');
    await jobsIkeaPage.clickSearchJobsButton();    
  });

  await test.step('Fallback search if no results', async () => {
    const count = await searchResultPage.extractCounterValue();
    if (count === 0) {
      await jobsIkeaPage.fillSearchInput('Designer');
      await jobsIkeaPage.clickSearchJobsButton(); 
    }
  });

  await test.step('Open first job and verify title', async () => {
    await searchResultPage.clickFirstJobCard();
    expect(await jobsDetailsPage.getJobTitle()).toContain('Manager');    
  });

  await test.step('Save job and verify saved counter', async () => {
    await jobsDetailsPage.clickSaveButton();
    //const savedCount = await jobsDetailsPage.getSavedJobsCount();
    await expect(jobsDetailsPage.savedJobsCounter).toHaveText('(1)');
  });

  await test.step('Open Saved jobs and verify title', async () => {
    await jobsDetailsPage.clickSavedJobs();
    expect(await jobsDetailsPage.getSavedJobTitle()).toContain('Manager');
  });
});