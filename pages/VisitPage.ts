import { Page, Locator } from '@playwright/test';

export class VisitPage {
  readonly page: Page;
  readonly openingHoursLink: Locator;
 
  constructor(page: Page) {
    this.page = page;
    this.openingHoursLink = page.locator('.strong.fs-17', { hasText: 'Opening hours' });    
  }


  async clickOpeningHoursLink() {
    await this.openingHoursLink.click();
  }


}