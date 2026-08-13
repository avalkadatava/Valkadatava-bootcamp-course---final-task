import { Page, Locator } from '@playwright/test';

export class MuseumHomePage {
  readonly page: Page;
  readonly visitLink: Locator;
 
  constructor(page: Page) {
    this.page = page;
    this.visitLink = page.locator('footer').getByRole('link', { name: 'Visit', exact: true });    
  }


  async clickVisitLink() {
    await this.visitLink.click();
  }


}