import { Page, Locator } from '@playwright/test';

export class JobsIkeaPage {
  readonly page: Page;
  readonly acceptButton: Locator;
  readonly searchInput: Locator;
  readonly searchJobsButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.acceptButton = page.locator('#system-ialert-button');
    this.searchInput = page.getByRole('searchbox', { name: 'Keyword Search' });
    this.searchJobsButton = page.locator('.button--blue.button--text-white', { hasText: 'Search jobs' });
  }

  async clickAcceptCookies() {
    await this.acceptButton.click();
  }

  async fillSearchInput(jobTitle: string) {
    await this.searchInput.fill(jobTitle);
  }

  async clickSearchJobsButton() {
    await this.searchJobsButton.click();
  }
}