import fs from "fs";
import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { test } from '../fixture/fixtures';

const { Given, When, Then } = createBdd(test);

const isoDate = (monthsOffset) => {
  const d = new Date();
  d.setMonth(d.getMonth() + monthsOffset);
  return d.toISOString().slice(0, 10);
};

async function filterTransactions(accountsPage, start, end) {
  await accountsPage.startDate.fill(start);
  await accountsPage.endDate.fill(end);
  await accountsPage.updateTransactionsBtn.click();
  accountsPage.range = { start, end };
}

// ---------- Accounts list ----------

Then('the active accounts filter is selected', async ({ accountsPage }) => {
  await expect(accountsPage.activeBtn).toHaveAttribute('aria-pressed', 'true');
  await expect(accountsPage.closedBtn).toHaveAttribute('aria-pressed', 'false');
});

Then('the closed accounts filter is selected', async ({ accountsPage }) => {
  await expect(accountsPage.closedBtn).toHaveAttribute('aria-pressed', 'true');
  await expect(accountsPage.activeBtn).toHaveAttribute('aria-pressed', 'false');
});

Then('the balance notice is displayed', async ({ accountsPage }) => {
  await expect(accountsPage.balanceNotice).toBeVisible();
});

Then('at least one account is listed with its account number', async ({ accountsPage }) => {
  await expect(accountsPage.accountDetailsLinks.first()).toBeVisible();
  await expect(accountsPage.page.getByRole('main').getByText(/^\d{8}$/).first()).toBeVisible();
});

When('the user views closed accounts', async ({ accountsPage }) => {
  await accountsPage.closedBtn.click();
});

When('the user views active accounts', async ({ accountsPage }) => {
  await accountsPage.activeBtn.click();
});

// ---------- Account details ----------

When("the user opens the first account's details", async ({ accountsPage }) => {
  await accountsPage.firstAccountDetailsLink.click();
  await expect(accountsPage.summaryTab).toBeVisible();
});

Then('the account summary shows the balance, AER, interest paid, next interest date and notice period', async ({ accountsPage }) => {
  const panel = accountsPage.summaryPanel;
  await expect(panel.getByRole('heading', { name: 'Your account summary' })).toBeVisible();
  await expect(panel.locator('dt:has-text("Current balance") + dd')).toHaveText(/^£[\d,]+\.\d{2}$/);
  await expect(panel.getByRole('definition').filter({ hasText: /^\d+\.\d{2}%$/ }).first()).toBeVisible(); // AER
  await expect(panel.locator('dt:has-text("Interest paid") + dd')).not.toBeEmpty();
  await expect(panel.locator('dt:has-text("Next interest due date") + dd')).not.toBeEmpty();
  await expect(panel.locator('dt:has-text("Notice period") + dd')).toHaveText(/\d+ days?/);
});

When('the user chooses the account option {string}', async ({ accountsPage }, option) => {
  await accountsPage.accountOptions.selectOption({ label: option });
});

Then('the {string} screen is displayed', async ({ page }, heading) => {
  await expect(page.getByRole('heading', { name: heading, level: 1 })).toBeVisible();
});

// ---------- Transactions ----------

When('the user opens the transactions tab', async ({ accountsPage }) => {
  await accountsPage.transactionsTab.click();
  await expect(accountsPage.sortByDateBtn).toBeVisible();
});

Then('the transaction actions are displayed', async ({ accountsPage }) => {
  await expect(accountsPage.downloadStatementBtn).toBeVisible();
  await expect(accountsPage.printBtn).toBeVisible();
  await expect(accountsPage.exportLink).toBeVisible();
});

Then('the transactions are sorted newest first', async ({ accountsPage }) => {
  await expect(accountsPage.transactionDates.first()).toBeVisible();
  const dates = await accountsPage.transactionDateList();
  expect(dates.length).toBeGreaterThan(1);
  const sorted = [...dates].sort((a, b) => b - a);
  expect(dates).toEqual(sorted);
});

When('the user reverses the transaction sort order', async ({ accountsPage }) => {
  await accountsPage.sortByDateBtn.click();
  await expect(accountsPage.sortByDateBtn).toHaveText(/ascending/i);
});

Then('the transactions are sorted oldest first', async ({ accountsPage }) => {
  const dates = await accountsPage.transactionDateList();
  const sorted = [...dates].sort((a, b) => a - b);
  expect(dates).toEqual(sorted);
});

When('the user filters transactions from {int} months ago to today', async ({ accountsPage }, months) => {
  await filterTransactions(accountsPage, isoDate(-months), isoDate(0));
});

When('the user filters transactions from today to {int} months ago', async ({ accountsPage }, months) => {
  await filterTransactions(accountsPage, isoDate(0), isoDate(-months));
});

When('the user filters transactions from {int} months ago to {int} months ahead', async ({ accountsPage }, back, ahead) => {
  await filterTransactions(accountsPage, isoDate(-back), isoDate(ahead));
});

When('the user clears the transaction date range and updates', async ({ accountsPage }) => {
  await filterTransactions(accountsPage, '', '');
});

Then('only transactions within the date range are listed', async ({ accountsPage }) => {
  await expect(accountsPage.startDateError).toHaveCount(0);
  await expect(accountsPage.transactionDates.first()).toBeVisible();
  const start = new Date(`${accountsPage.range.start}T00:00:00Z`);
  const end = new Date(`${accountsPage.range.end}T23:59:59Z`);
  for (const d of await accountsPage.transactionDateList()) {
    expect(d >= start && d <= end, `${d.toISOString()} should be between ${accountsPage.range.start} and ${accountsPage.range.end}`).toBe(true);
  }
});

Then('the transaction start date error {string} is displayed', async ({ accountsPage }, message) => {
  await expect(accountsPage.startDateError).toHaveText(message);
});

Then('the transaction end date error {string} is displayed', async ({ accountsPage }, message) => {
  await expect(accountsPage.endDateError).toHaveText(message);
});

// ---------- Header, menu and sign out ----------

Then('the header greets the customer by name', async ({ accountsPage }) => {
  await expect(accountsPage.greeting).toBeVisible();
  await expect(accountsPage.customerName).not.toBeEmpty();
});

Then('the sign out button is displayed', async ({ accountsPage }) => {
  await expect(accountsPage.signOutBtn).toBeVisible();
});

When('the user clicks the {string} menu item', async ({ accountsPage }, item) => {
  await accountsPage.menu[item].click();
});

Then('the {string} page heading is displayed', async ({ page }, heading) => {
  await expect(page.getByRole('heading', { name: heading, level: 1 })).toBeVisible();
});

Then('the Help menu item points to {string} and opens in a new window', async ({ accountsPage }, url) => {
  await expect(accountsPage.menu['Help']).toHaveAttribute('href', url);
  await expect(accountsPage.menu['Help']).toHaveAttribute('target', '_blank');
});

When('the user signs out', async ({ accountsPage }) => {
  await accountsPage.signOutBtn.click();
});

Then('the signed out screen is displayed', async ({ accountsPage }) => {
  await expect(accountsPage.signedOutHeading).toBeVisible();
  await expect(accountsPage.page.getByText('Thank you for using our secure online system.')).toBeVisible();
  await expect(accountsPage.signOutBtn).toHaveCount(0);
});

When('the user opens the accounts page directly', async ({ accountsPage }) => {
  await expect(accountsPage.signedOutHeading).toBeVisible();
  await accountsPage.page.goto(new URL('/accounts/list', process.env.URL).toString());
});

Then('the user is not shown any account details', async ({ accountsPage }) => {
  await accountsPage.page.waitForLoadState('networkidle');
  await expect(accountsPage.accountDetailsLinks).toHaveCount(0);
  await expect(accountsPage.signOutBtn).toHaveCount(0);
});

// ---------- Statement, export and print ----------

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
// "2026-08-10" -> "10-August-2026" (format used in the statement file name)
const statementDate = iso => { const [y, m, d] = iso.split('-'); return `${Number(d)}-${MONTHS[Number(m) - 1]}-${y}`; };

async function captureDownload(page, trigger) {
  const [download] = await Promise.all([page.waitForEvent('download'), trigger()]);
  const path = await download.path();
  return { name: download.suggestedFilename(), content: fs.readFileSync(path) };
}

// Parses the export: title line, Start/End line, header line, then one row per transaction.
function parseCsv(buffer) {
  const lines = buffer.toString('utf8').replace(/^﻿/, '').trim().split(/\r?\n/);
  const cells = line => [...line.matchAll(/"((?:[^"]|"")*)"/g)].map(m => m[1].replace(/""/g, '"'));
  const [, start, , end] = cells(lines[1]);
  return { title: cells(lines[0])[0], start, end, header: cells(lines[2]), rows: lines.slice(3).map(cells) };
}

Then('each transaction shows a date, description, amount in\\/out and balance', async ({ accountsPage }) => {
  await expect(accountsPage.transactionDates.first()).toBeVisible();
  const rows = accountsPage.transactionsPanel.getByRole('definition');
  const count = await accountsPage.transactionDates.count();
  expect(await rows.count()).toBe(count);
  for (let i = 0; i < count; i++) {
    await expect(rows.nth(i)).toHaveText(/^\s*\S.*Amount in\/out\s*-?£[\d,]+\.\d{2}\s*Balance\s*-?£[\d,]+\.\d{2}\s*$/s);
  }
});

When('the user downloads the statement', async ({ accountsPage }) => {
  accountsPage.download = await captureDownload(accountsPage.page, () => accountsPage.downloadStatementBtn.click());
});

Then('a PDF statement for the account is downloaded', async ({ accountsPage }) => {
  const { name, content } = accountsPage.download;
  expect(name).toMatch(/^Statement-\d{8}-\d{1,2}-[A-Za-z]+-\d{4}-\d{1,2}-[A-Za-z]+-\d{4}\.pdf$/);
  expect(content.subarray(0, 5).toString('latin1')).toBe('%PDF-');
  expect(content.length).toBeGreaterThan(1000);
});

Then('the statement file name covers the selected date range', async ({ accountsPage }) => {
  const { start, end } = accountsPage.range;
  expect(accountsPage.download.name).toContain(`-${statementDate(start)}-${statementDate(end)}.pdf`);
});

When('the user exports the transactions', async ({ accountsPage }) => {
  accountsPage.download = await captureDownload(accountsPage.page, () => accountsPage.exportLink.click());
});

Then('a CSV file of the transactions is downloaded', async ({ accountsPage }) => {
  const { name, content } = accountsPage.download;
  expect(name).toMatch(/_\d{4}-\d{2}-\d{2}_\d{4}-\d{2}-\d{2}\.csv$/);
  const csv = parseCsv(content);
  expect(csv.title).toMatch(/Transactions exported on \d{4}-\d{2}-\d{2}/);
  expect(csv.header).toEqual(['Date', 'Description', 'Amount', 'Balance']);
  accountsPage.csv = csv;
});

Then('the CSV covers the selected date range', async ({ accountsPage }) => {
  const { start, end } = accountsPage.range;
  expect(accountsPage.csv.start).toBe(start);
  expect(accountsPage.csv.end).toBe(end);
  expect(accountsPage.download.name).toContain(`_${start}_${end}.csv`);
  for (const [date] of accountsPage.csv.rows) {
    expect(date >= start && date <= end, `${date} should be between ${start} and ${end}`).toBe(true);
  }
});

Then('the CSV contains the same transactions as the screen', async ({ accountsPage }) => {
  const screenDates = (await accountsPage.transactionDateList()).map(d => d.toISOString().slice(0, 10));
  const csvDates = accountsPage.csv.rows.map(r => r[0]);
  expect([...csvDates].sort()).toEqual([...screenDates].sort());
  for (const [, description, amount, balance] of accountsPage.csv.rows) {
    expect(description).not.toBe('');
    expect(amount).toMatch(/^-?\d+(\.\d{1,2})?$/);
    expect(balance).toMatch(/^-?\d+(\.\d{1,2})?$/);
  }
});

When('the user prints the transactions', async ({ accountsPage }) => {
  // Replace window.print so the test records the call instead of opening a real dialog.
  await accountsPage.page.evaluate(() => { window.__printCalls = 0; window.print = () => { window.__printCalls++; }; });
  await accountsPage.printBtn.click();
});

Then('the browser print dialog is opened', async ({ accountsPage }) => {
  await expect.poll(() => accountsPage.page.evaluate(() => window.__printCalls)).toBe(1);
});
