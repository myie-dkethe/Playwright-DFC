import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { test } from '../fixture/fixtures';
import { loginUser } from "./signin.steps";
import { resolveAmount } from "./maturityoptions.steps";

const { Given, When, Then } = createBdd(test);

Given('the user is on the notice to withdraw screen', async ({ signInPage, noticeToWithdrawPage }) => {
  await loginUser(signInPage);
  await noticeToWithdrawPage.accountsMenu.click();
  await noticeToWithdrawPage.noticeToWithdrawLink.click();
  await expect(noticeToWithdrawPage.heading).toBeVisible();
});

Then('the notice to withdraw summary screen is displayed', async ({ noticeToWithdrawPage }) => {
  await expect(noticeToWithdrawPage.heading).toBeVisible();
  await expect(noticeToWithdrawPage.createNoticeBtn).toBeVisible();
  await expect(noticeToWithdrawPage.updateWithdrawalsBtn).toBeVisible();
  await expect(noticeToWithdrawPage.backToAccountsBtn).toBeVisible();
});

Then('the notice account is selected', async ({ noticeToWithdrawPage }) => {
  await expect(noticeToWithdrawPage.summaryAccountSelect).not.toHaveValue('');
});

When('the user clicks create a new notice', async ({ noticeToWithdrawPage }) => {
  await noticeToWithdrawPage.createNoticeBtn.click();
  await expect(noticeToWithdrawPage.withdrawalReason).toBeVisible();
});

Then('the withdrawal details screen shows the account balance, notice period and nominated account', async ({ noticeToWithdrawPage }) => {
  await expect(noticeToWithdrawPage.balance).toHaveText(/^£[\d,]+\.\d{2}$/);
  await expect(noticeToWithdrawPage.noticePeriod).toHaveText(/\d+ days?/);
  await expect(noticeToWithdrawPage.nominatedAccountHolder).not.toBeEmpty();
});

Then('the withdrawal reason options are displayed', async ({ noticeToWithdrawPage }, dataTable) => {
  const expected = dataTable.raw().map(r => r[0]);
  const actual = (await noticeToWithdrawPage.withdrawalReason.locator('option').allTextContents())
    .map(t => t.trim()).filter(t => t !== 'Please select');
  expect(actual).toEqual(expected);
});

When('the user selects the withdrawal reason {string}', async ({ noticeToWithdrawPage }, reason) => {
  await noticeToWithdrawPage.withdrawalReason.selectOption({ label: reason });
});

When('the user enters a withdrawal amount of {string}', async ({ noticeToWithdrawPage }, amount) => {
  const value = await resolveAmount(amount, () => noticeToWithdrawPage.balanceAsNumber());
  await noticeToWithdrawPage.amount.fill(value);
});

When('the user ticks close the account', async ({ noticeToWithdrawPage }) => {
  await noticeToWithdrawPage.closeAccountCheckbox.check({ force: true }); // custom checkbox: the label covers the input
  await expect(noticeToWithdrawPage.closeAccountCheckbox).toBeChecked();
});

Then('the withdrawal amount field is disabled', async ({ noticeToWithdrawPage }) => {
  await expect(noticeToWithdrawPage.amount).toBeDisabled();
});

When('the user clicks continue on notice to withdraw', async ({ noticeToWithdrawPage }) => {
  await noticeToWithdrawPage.continueBtn.click();
});

When('the user clicks cancel on notice to withdraw', async ({ noticeToWithdrawPage }) => {
  await noticeToWithdrawPage.cancelBtn.click();
});

Then('the notice review screen shows the amount {string} paid to the nominated account', async ({ noticeToWithdrawPage }, amount) => {
  await expect(noticeToWithdrawPage.reviewHeading).toBeVisible();
  await expect(noticeToWithdrawPage.reviewFrom).toHaveText(/\d{8}$/);
  await expect(noticeToWithdrawPage.reviewTo).toHaveText(/^Nominated account\s*\d{2}-\d{2}-\d{2} - \d{8}$/);
  await expect(noticeToWithdrawPage.reviewAmount).toHaveText(amount);
});

Then('the notice review screen shows the account will be closed', async ({ noticeToWithdrawPage }) => {
  await expect(noticeToWithdrawPage.reviewCloseMessage).toBeVisible();
});

// Deliberately only checks the button is there - the notice must never be confirmed.
Then('the notice to withdraw is not confirmed', async ({ noticeToWithdrawPage }) => {
  await expect(noticeToWithdrawPage.confirmBtn).toBeVisible();
  await expect(noticeToWithdrawPage.confirmBtn).toBeEnabled();
});

When('the user cancels the notice on the review screen', async ({ noticeToWithdrawPage }) => {
  await noticeToWithdrawPage.reviewCancelBtn.click();
});

Then('the withdrawal details screen is displayed', async ({ noticeToWithdrawPage }) => {
  await expect(noticeToWithdrawPage.withdrawalReason).toBeVisible();
  await expect(noticeToWithdrawPage.reviewHeading).toHaveCount(0);
});

When('the user clicks update withdrawals', async ({ noticeToWithdrawPage }) => {
  await noticeToWithdrawPage.updateWithdrawalsBtn.click();
});

Then('a secure message with subject {string} is displayed', async ({ noticeToWithdrawPage }, subject) => {
  await expect(noticeToWithdrawPage.page.getByRole('heading', { name: 'Send a new message', level: 1 })).toBeVisible();
  await expect(noticeToWithdrawPage.messageSubject).toHaveText(subject);
  await expect(noticeToWithdrawPage.sendMessageBtn).toBeVisible();
});

When('the user clicks back to accounts on notice to withdraw', async ({ noticeToWithdrawPage }) => {
  await noticeToWithdrawPage.backToAccountsBtn.click();
});

Then('the withdrawal reason error {string} is displayed', async ({ noticeToWithdrawPage }, message) => {
  await expect(noticeToWithdrawPage.reasonError).toHaveText(message);
});

Then('the withdrawal amount error {string} is displayed', async ({ noticeToWithdrawPage }, message) => {
  await expect(noticeToWithdrawPage.amountError).toHaveText(message);
});
