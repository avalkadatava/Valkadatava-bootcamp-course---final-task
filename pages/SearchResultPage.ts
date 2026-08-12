import { Page, Locator } from '@playwright/test';

export class SearchResultPage {
  readonly page: Page;
  readonly resultHeader: Locator;
  readonly firstJobCard: Locator;

  constructor(page: Page) {
    this.page = page;
    this.resultHeader = page.getByRole('heading', { name: /results for/i });;
    this.firstJobCard = page.locator('.job-list__item').first();
  }

  async getResultCounterValue(): Promise<string>{
    return await this.resultHeader.textContent() as string;
  }

  async extractCounterValue(): Promise<number> {
    const text = await this.resultHeader.textContent();
    const match = text?.match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  }

  async clickFirstJobCard() {
    await this.firstJobCard.click();
  }

  async extractSearchedJobTitle(): Promise<string> {
  const text = await this.resultHeader.textContent();
  const match = text?.match(/results for\s+(.+)/i);
  return match ? match[1].trim() : '';
  } 


}