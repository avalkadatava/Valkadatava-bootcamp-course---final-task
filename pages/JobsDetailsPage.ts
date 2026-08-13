import { Page, Locator } from '@playwright/test';

export class JobsDetailsPage {
  readonly page: Page;
  readonly jobTitleHeader: Locator;
  readonly saveButton: Locator;
  readonly savedJobsCounter: Locator;
  readonly savedJobItem: Locator;

  constructor(page: Page) {
    this.page = page;
    this.jobTitleHeader = page.locator('h1.text--white');
    this.saveButton = page.locator('button.button--save-job--jd');
    this.savedJobsCounter = page.locator('.saved-jobs-dropdown__number');
    this.savedJobItem = page.locator('.saved-jobs-dropdown__jobtitle');
  }

  async getJobTitle(): Promise<string> {
    const text = await this.jobTitleHeader.textContent();
    return text?.trim() || '';
  }

  async clickSaveButton() {
    await this.page.waitForLoadState('networkidle');
    await this.saveButton.click();
  }

  // async getSavedJobsCount(): Promise<number> {
  // const text = await this.savedJobsCounter.textContent();
  // const match = text?.match(/\d+/);
  // return match ? parseInt(match[0], 10) : 0;
  // }

  async getSavedJobsCountLocator(): Promise<number> {
  const text = await this.savedJobsCounter.textContent();
  const match = text?.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
  }

  async clickSavedJobs() {
    await this.savedJobsCounter.click();
  }

  async getSavedJobTitle(): Promise<string> {
  const text = await this.savedJobItem.textContent();
  return text?.trim() || '';
}


}