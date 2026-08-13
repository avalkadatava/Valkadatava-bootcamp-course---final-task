import { Page, Locator } from '@playwright/test';

export class JobsIkeaPage {
  readonly page: Page;
  readonly acceptButton: Locator;
  readonly searchInput: Locator;
  readonly searchJobsButton: Locator;
  readonly emailInput: Locator;
  readonly categoryDropdown: Locator;
  readonly locationInput: Locator;
  readonly locationOption: Locator;
  readonly addButton: Locator;
  readonly signUpButton: Locator;
  readonly confirmationMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.acceptButton = page.locator('#system-ialert-button');
    this.searchInput = page.getByRole('searchbox', { name: 'Keyword Search' });
    this.searchJobsButton = page.locator('.button--blue.button--text-white', { hasText: 'Search jobs' });
    this.emailInput = page.locator('input[name="EmailAddress"]');
    this.categoryDropdown = page.locator('select[name="Category"]');
    this.locationInput = page.getByRole('combobox', { name: 'Location Type to Search for a Location' });
    this.locationOption = page.getByRole('option', { name: 'Poland', exact: true });
    this.addButton = page.getByRole('button', { name: 'Add Job Alert' });
    this.signUpButton = page.getByRole('button', { name: 'Sign Up' });
    this.confirmationMessage = page.getByText('Your subscription was submitted successfully.');
  }

  async clickAcceptCookies() {
    await this.page.waitForLoadState('networkidle');
    await this.acceptButton.click();
  }

  async fillSearchInput(jobTitle: string) {
    await this.page.waitForLoadState('networkidle');
    await this.searchInput.fill(jobTitle);
  }

  async clickSearchJobsButton() {
    await this.searchJobsButton.click();
  }

  async fillEmail(jobTitle: string) {
    await this.emailInput.fill(jobTitle);
  }

  async selectCategory(categoryName: string): Promise<void> {
  await this.categoryDropdown.selectOption({ label: categoryName });
  }

  async fillAndSelectLocation(location: string): Promise<void> {
    await this.locationInput.pressSequentially(location);
    await this.locationOption.click();
  }

  async clickAddJobAlertButton() {
    await this.addButton.click();
  }

  async clickSignUpButton() {
    await this.signUpButton.click();
  }
}