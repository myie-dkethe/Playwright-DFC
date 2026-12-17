import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { test } from '../fixture/fixtures';

const { Then, When } = createBdd(test);

Then('the footer link {string} points to {string}', async ({ footerPage }, name, url) => {
  await expect(footerPage.link(name)).toHaveAttribute('href', url);
});

Then('the footer link {string} opens in a new window', async ({ footerPage }, name) => {
  await expect(footerPage.link(name)).toHaveAttribute('target', '_blank');
});

Then('the footer shows the DF Capital logo and regulatory text', async ({ footerPage }) => {
  await expect(footerPage.logo).toBeVisible();
  await expect(footerPage.legalText).toContainText('authorised by the Prudential Regulation Authority');
});

When('the user clicks the footer link {string}', async ({ footerPage }, name) => {
  const [popup] = await Promise.all([
    footerPage.page.waitForEvent('popup'),
    footerPage.link(name).click(),
  ]);
  footerPage.popup = popup;
});

Then('a new window opens on {string}', async ({ footerPage }, url) => {
  await expect(footerPage.popup).toHaveURL(url);
  await footerPage.popup.close();
});
