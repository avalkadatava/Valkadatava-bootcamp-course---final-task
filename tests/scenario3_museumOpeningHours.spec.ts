import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { MuseumHomePage } from '../pages/MuseumHomePage';
import { VisitPage } from '../pages/VisitPage';

test('Scenario 3: Museum: Opening Hours page is available', async ({ page }) => {
  const homePage = new HomePage(page);
  const museumHomePage = new MuseumHomePage(page);
  const visitPage = new VisitPage(page);
  
  await test.step('Open IKEA website and navigate to Museum', async () => {
    await homePage.goto();
    await homePage.clickAcceptCookies();
    await homePage.clickMuseumLink();
  });

  await test.step('Navigate to Visit page', async () => {
    await museumHomePage.clickVisitLink(); 
  });

  await test.step('Navigate to Opening Hours page', async () => {
    await visitPage.clickOpeningHoursLink(); 
    await expect(page).toHaveURL(/opening-hours/);
  });


});