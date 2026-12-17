import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { test } from '../fixture/fixtures';

const { When, Then } = createBdd(test);

When('the user opens nominated accounts from Move Money', async ({ nominatedAccountPage }) => {
  await nominatedAccountPage.moveMoneyMenu.click();
  await expect(nominatedAccountPage.moveMoneyHeading).toBeVisible();
  await nominatedAccountPage.nominatedAccountsLink.click();
  await expect(nominatedAccountPage.heading).toBeVisible();
});

When('the user selects the first withdrawal account', async ({ nominatedAccountPage }) => {
  const options = await nominatedAccountPage.withdrawalAccount.locator('option').evaluateAll(
    opts => opts.map(o => o.value).filter(Boolean));
  if (!options.length) throw new Error('No withdrawal account available');
  await nominatedAccountPage.withdrawalAccount.selectOption(options[0]);
});

Then('the nominated account holder name, account number and sort code are displayed', async ({ nominatedAccountPage }) => {
  await expect(nominatedAccountPage.accountDetailsHeading).toBeVisible();
  await expect(nominatedAccountPage.accountHolderName).not.toBeEmpty();
  await expect(nominatedAccountPage.accountNumber).toHaveText(/^\d{8}$/);
  await expect(nominatedAccountPage.sortCode).toHaveText(/^\d{2}-\d{2}-\d{2}$/);
});

When('the user clicks change details on the nominated account', async ({ nominatedAccountPage }) => {
  await nominatedAccountPage.changeDetailsBtn.click();
});

When('the user clicks back to accounts on the nominated account', async ({ nominatedAccountPage }) => {
  await nominatedAccountPage.backToAccountsBtn.click();
});

Then('no nominated account details are displayed', async ({ nominatedAccountPage }) => {
  await expect(nominatedAccountPage.withdrawalAccount).toHaveValue('');
  await expect(nominatedAccountPage.accountDetailsHeading).toHaveCount(0);
  await expect(nominatedAccountPage.changeDetailsBtn).toHaveCount(0);
});
