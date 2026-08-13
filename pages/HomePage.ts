import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly acceptButton: Locator;
  readonly jobsLink: Locator;
  readonly museumLink: Locator;
 
  constructor(page: Page) {
    this.page = page;
    this.acceptButton = page.locator('#onetrust-accept-btn-handler');
    this.jobsLink = page.getByRole('link', { name: 'Jobs' });
    this.museumLink = page.getByRole('link', { name: 'IKEA Museum' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickAcceptCookies() {
    await this.page.waitForLoadState('networkidle');
    await this.acceptButton.click();
  }

  async clickJobsTab() {
    await this.jobsLink.click();
  }

  async clickMuseumLink() {
    await this.museumLink.click();
  }
}