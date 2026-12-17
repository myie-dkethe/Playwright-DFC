import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { test } from '../fixture/fixtures';

const { Given, When, Then } = createBdd(test);

const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Remembers the account being viewed so later steps can check other screens use the same one.
async function rememberAccount(accountsPage) {
  await expect(accountsPage.detailsAccountNumber).toBeVisible();
  accountsPage.account = {
    name: (await accountsPage.detailsHeading.textContent()).trim(),
    number: (await accountsPage.detailsAccountNumber.textContent()).trim(),
  };
}

Given("the user opens the first active account's details from the accounts list", async ({ accountsPage }) => {
  await expect(accountsPage.activeBtn).toHaveAttribute('aria-pressed', 'true');
  accountsPage.listCard = {
    name: (await accountsPage.firstCardName.textContent()).trim(),
    number: (await accountsPage.firstCardNumber.textContent()).trim(),
    balance: (await accountsPage.firstCardBalance.textContent()).trim(),
  };
  await accountsPage.firstAccountDetailsLink.click();
  await rememberAccount(accountsPage);
});

When("the user opens the first closed account's details", async ({ accountsPage }) => {
  await accountsPage.menu['My Accounts'].click();
  await accountsPage.closedBtn.click();
  await expect(accountsPage.closedBtn).toHaveAttribute('aria-pressed', 'true');
  await accountsPage.firstAccountDetailsLink.click();
  await rememberAccount(accountsPage);
});

Then('the account details show the account name, number and balance from the accounts list', async ({ accountsPage }) => {
  await expect(accountsPage.detailsHeading).toHaveText(accountsPage.listCard.name);
  await expect(accountsPage.detailsAccountNumber).toHaveText(accountsPage.listCard.number);
  await expect(accountsPage.detailsBalance).toHaveText(accountsPage.listCard.balance);
});

Then('the account balance is {string}', async ({ accountsPage }, balance) => {
  await expect(accountsPage.detailsBalance).toHaveText(balance);
});

// ---------- Tabs ----------

When('the user opens the summary tab', async ({ accountsPage }) => {
  await accountsPage.summaryTab.click();
});

Then('the Summary tab is selected', async ({ accountsPage }) => {
  await expect(accountsPage.summaryTab).toHaveAttribute('aria-selected', 'true');
  await expect(accountsPage.summaryPanel).toBeVisible();
});

Then('the Transactions tab is selected', async ({ accountsPage }) => {
  await expect(accountsPage.transactionsTab).toHaveAttribute('aria-selected', 'true');
  await expect(accountsPage.transactionsPanel).toBeVisible();
});

// ---------- Matured banner ----------

Then('the matured account banner is displayed', async ({ accountsPage }) => {
  await expect(accountsPage.maturedBanner).toBeVisible();
  await expect(accountsPage.maturedBanner).toContainText(accountsPage.account.name);
  await expect(accountsPage.viewMaturityOptionsLink).toBeVisible();
});

Then('the matured account banner is not displayed', async ({ accountsPage }) => {
  await expect(accountsPage.maturedBanner).toHaveCount(0);
  await expect(accountsPage.viewMaturityOptionsLink).toHaveCount(0);
});

When('the user clicks view maturity options on the account details', async ({ accountsPage }) => {
  await accountsPage.viewMaturityOptionsLink.click();
});

Then('the maturity options are for the same account', async ({ accountsPage, maturityOptionsPage }) => {
  await expect(maturityOptionsPage.accountNumber).toHaveText(accountsPage.account.number);
});

// ---------- Account options ----------

Then('the account options are', async ({ accountsPage }, dataTable) => {
  const expected = dataTable.raw().map(r => r[0]);
  await expect(accountsPage.accountOptions).toBeVisible();
  const actual = await accountsPage.accountOptions.evaluate(s => [...s.options].map(o => o.text.trim()));
  expect(actual).toEqual(expected);
});

Then('{string} is the selected account option', async ({ accountsPage }, option) => {
  await expect(accountsPage.accountOptions.locator('option:checked')).toHaveText(option);
});

Then('the account option {string} is not available', async ({ accountsPage }, option) => {
  await expect(accountsPage.accountOptions.locator('option', { hasText: option })).toHaveCount(0);
});

Then('the user stays on the account details', async ({ accountsPage }) => {
  await expect(accountsPage.detailsHeading).toHaveText(accountsPage.account.name);
  await expect(accountsPage.accountOptions).toBeVisible();
});

Then('the nominated account screen has the same account selected', async ({ accountsPage, nominatedAccountPage }) => {
  await expect(nominatedAccountPage.withdrawalAccount.locator('option:checked'))
    .toHaveText(new RegExp(`${escape(accountsPage.account.number)}$`));
});

Then('the secure message related account is the same account', async ({ accountsPage, messagePage }) => {
  await expect(messagePage.relatedAccount.locator('option:checked'))
    .toHaveText(new RegExp(`^${escape(accountsPage.account.number)}`));
});

When('the user clicks return to messages on the new message form', async ({ messagePage }) => {
  await messagePage.cancelBtn.click(); // "Return to messages" on the form is #messaging-twoway-send-cancel
});

Then('no secure message subject is selected', async ({ messagePage }) => {
  await expect(messagePage.subject.locator('option:checked')).toHaveText('Please select');
});

Then('the notice to withdraw screen has the same account selected', async ({ accountsPage, noticeToWithdrawPage }) => {
  await expect(noticeToWithdrawPage.summaryAccountSelect.locator('option:checked'))
    .toHaveText(new RegExp(`${escape(accountsPage.account.number)}$`));
  await expect(noticeToWithdrawPage.createNoticeBtn).toBeVisible();
});

Then('the withdrawal details are for the same account', async ({ accountsPage, noticeToWithdrawPage }) => {
  await expect(noticeToWithdrawPage.accountSelect.locator('option:checked'))
    .toHaveText(new RegExp(`${escape(accountsPage.account.number)}$`));
  await expect(noticeToWithdrawPage.page.locator('dt:has-text("Account number") + dd').first()).toHaveText(accountsPage.account.number);
});

// ---------- Sidebar ----------

Then('the sidebar lists the account being viewed with its balance', async ({ accountsPage }) => {
  await expect(accountsPage.sidebarCurrent).toHaveCount(1);
  const balance = (await accountsPage.detailsBalance.textContent()).trim();
  await expect(accountsPage.sidebarCurrent).toHaveAccessibleName(
    `You are currently viewing ${accountsPage.account.name} Balance: ${balance}`);
});

Then('the sidebar lists the other accounts with their balances', async ({ accountsPage }) => {
  expect(await accountsPage.sidebarOthers.count()).toBeGreaterThan(0);
  for (const name of await accountsPage.sidebarOthers.evaluateAll(els => els.map(e => e.textContent.replace(/\s+/g, ' ').trim()))) {
    expect(name).toMatch(/Balance: £[\d,]+\.\d{2}/);
  }
});

When('the user opens another account from the sidebar', async ({ accountsPage }) => {
  const link = accountsPage.sidebarOthers.first();
  // Link text is "Click here to go to <account name> Balance: £x" (part of it screen-reader only).
  const text = (await link.textContent()).replace(/\s+/g, ' ');
  accountsPage.target = text.match(/go to\s*(.+?)\s*Balance:/)[1].trim();
  await link.click();
});

Then('the account details are shown for that account', async ({ accountsPage }) => {
  await expect(accountsPage.detailsHeading).toHaveText(accountsPage.target);
  await rememberAccount(accountsPage);
});

Then('the sidebar marks that account as the one being viewed', async ({ accountsPage }) => {
  await expect(accountsPage.sidebarCurrent).toHaveAccessibleName(new RegExp(`^You are currently viewing ${escape(accountsPage.target)} Balance:`));
});
