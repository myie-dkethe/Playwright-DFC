import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { test } from '../fixture/fixtures';
import { loginUser } from "./signin.steps";

const { Given, When, Then } = createBdd(test);

// Turns the OVER_BALANCE / FULL_BALANCE placeholders into real amounts based on the account's balance.
export async function resolveAmount(amount, balanceAsNumber) {
  if (amount === 'FULL_BALANCE') return (await balanceAsNumber()).toFixed(2);
  if (amount === 'OVER_BALANCE') return ((await balanceAsNumber()) + 1).toFixed(2);
  return amount;
}

const OPTIONS = {
  'new account': p => p.newAccountOption,
  'entire balance': p => p.entireBalanceOption,
  'partial balance': p => p.partialBalanceOption,
};

Given('the user is on the maturity options screen', async ({ signInPage, maturityOptionsPage }) => {
  await loginUser(signInPage);
  await maturityOptionsPage.accountsMenu.click();
  await maturityOptionsPage.viewMaturityOptionsLink.first().click();
  await expect(maturityOptionsPage.heading).toBeVisible();
});

Then('the maturity options screen shows the account number and available balance', async ({ maturityOptionsPage }) => {
  await expect(maturityOptionsPage.accountNumber).toHaveText(/^\d{8}$/);
  await expect(maturityOptionsPage.availableBalance).toHaveText(/^£[\d,]+\.\d{2}$/);
});

Then('all three maturity options are displayed', async ({ maturityOptionsPage }) => {
  await expect(maturityOptionsPage.newAccountOption).toBeAttached();
  await expect(maturityOptionsPage.entireBalanceOption).toBeAttached();
  await expect(maturityOptionsPage.partialBalanceOption).toBeAttached();
  await expect(maturityOptionsPage.page.locator('#select-a-new-account-label')).toHaveText('Select a new account and transfer the funds to be the initial deposit');
  await expect(maturityOptionsPage.page.locator('#entire-balance-label')).toHaveText('Withdraw the entire balance to your Nominated Bank Account');
  await expect(maturityOptionsPage.page.locator('#partial-balance-label')).toHaveText('Withdraw partial balance to your Nominated Bank Account');
});

Then('the partial balance amount field is disabled', async ({ maturityOptionsPage }) => {
  await expect(maturityOptionsPage.amount).toBeDisabled();
});

Then('the partial balance amount field is enabled', async ({ maturityOptionsPage }) => {
  await expect(maturityOptionsPage.amount).toBeEnabled();
});

When('the user selects the maturity option {string}', async ({ maturityOptionsPage }, option) => {
  const radio = OPTIONS[option]?.(maturityOptionsPage);
  if (!radio) throw new Error(`Unknown maturity option "${option}"`);
  await radio.check({ force: true }); // custom radio: the label covers the input
  await expect(radio).toBeChecked();
});

When('the user enters a maturity amount of {string}', async ({ maturityOptionsPage }, amount) => {
  const value = await resolveAmount(amount, () => maturityOptionsPage.balanceAsNumber());
  await maturityOptionsPage.amount.fill(value);
});

When('the user clicks continue on maturity options', async ({ maturityOptionsPage }) => {
  await maturityOptionsPage.continueBtn.click();
});

When('the user clicks cancel on maturity options', async ({ maturityOptionsPage }) => {
  await maturityOptionsPage.cancelBtn.click();
});

Then('the {string} product list is displayed', async ({ maturityOptionsPage }, heading) => {
  await expect(maturityOptionsPage.page.getByRole('heading', { name: heading, level: 1 })).toBeVisible();
  await expect(maturityOptionsPage.productSelectButtons.first()).toBeVisible(); // products render after the heading
});

When('the user selects the first product', async ({ maturityOptionsPage }) => {
  const first = maturityOptionsPage.productSelectButtons.first();
  const productName = (await first.textContent()).trim().replace(/^Select\s+/, '');
  maturityOptionsPage.selectedProduct = productName;
  await first.click();
});

When('the user clicks back to options', async ({ maturityOptionsPage }) => {
  await maturityOptionsPage.backToOptionsBtn.click();
});

Then('the maturity review screen is displayed', async ({ maturityOptionsPage }) => {
  await expect(maturityOptionsPage.reviewHeading).toBeVisible();
});

Then('the maturity review screen shows the selected product with amount {string}', async ({ maturityOptionsPage }, amount) => {
  await expect(maturityOptionsPage.reviewHeading).toBeVisible();
  await expect(maturityOptionsPage.reviewProductName).toHaveText(maturityOptionsPage.selectedProduct);
  await expect(maturityOptionsPage.reviewAmount).toHaveText(amount);
});

Then('the maturity review screen shows the nominated account with amount {string}', async ({ maturityOptionsPage }, amount) => {
  await expect(maturityOptionsPage.reviewHeading).toBeVisible();
  await expect(maturityOptionsPage.reviewAccountHolder).not.toBeEmpty();
  await expect(maturityOptionsPage.reviewAmount).toHaveText(amount);
});

// Deliberately only checks the button is there - the request must never be submitted.
Then('the maturity option request is not submitted', async ({ maturityOptionsPage }) => {
  await expect(maturityOptionsPage.submitBtn).toBeVisible();
  await expect(maturityOptionsPage.submitBtn).toBeEnabled();
});

When('the user cancels the maturity option request', async ({ maturityOptionsPage }) => {
  await maturityOptionsPage.reviewCancelBtn.click();
});

Then('the maturity options screen is displayed', async ({ maturityOptionsPage }) => {
  await expect(maturityOptionsPage.heading).toBeVisible();
});

Then('the user remains on the maturity options screen', async ({ maturityOptionsPage }) => {
  await expect(maturityOptionsPage.heading).toBeVisible();
  await expect(maturityOptionsPage.reviewHeading).toHaveCount(0);
});

Then('the maturity option error {string} is displayed', async ({ maturityOptionsPage }, message) => {
  await expect(maturityOptionsPage.page.getByRole('alert').filter({ hasText: message })).toBeVisible();
});

Then('the maturity amount error {string} is displayed', async ({ maturityOptionsPage }, message) => {
  await expect(maturityOptionsPage.amountError).toHaveText(message);
});

Then('the maturity amount field does not contain {string}', async ({ maturityOptionsPage }, text) => {
  await expect(maturityOptionsPage.amount).not.toHaveValue(new RegExp(text, 'i'));
});

Then('the accounts list screen is displayed', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Accounts', level: 1 })).toBeVisible();
});
