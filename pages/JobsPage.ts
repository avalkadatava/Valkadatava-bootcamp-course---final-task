import { Page, Locator } from '@playwright/test';

export class JobsPage {
  readonly page: Page;
  readonly exploreAvailableJobsButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.exploreAvailableJobsButton = page.getByText('Explore available jobs');
  }

  async navigateToAvailableJobsList() {
    await this.exploreAvailableJobsButton.click();
  }


}