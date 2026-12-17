import fs from "fs";
import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { test } from '../fixture/fixtures';
import { agentUrl } from '../pages/agentportalpage';

const { Given, When, Then } = createBdd(test);

function agentCredentials() {
  const { AGENT_USERNAME: username, AGENT_PASSWORD: password } = process.env;
  if (!username || !password) throw new Error(`Missing AGENT_USERNAME/AGENT_PASSWORD in env/.env.${process.env.ENV}`);
  return { username, password };
}

// ---------- Login / logout ----------

Given('the agent is on the agent portal login page', async ({ agentLoginPage }) => {
  await agentLoginPage.open();
});

Given('the agent is logged in to the agent portal', async ({ agentLoginPage, agentPortalPage }) => {
  const { username, password } = agentCredentials();
  await agentLoginPage.open();
  await agentLoginPage.login(username, password);
  await expect(agentPortalPage.customerSearch).toBeVisible();
});

When('the agent signs in with valid credentials', async ({ agentLoginPage }) => {
  const { username, password } = agentCredentials();
  await agentLoginPage.login(username, password);
});

When('the agent signs in with username {string} and password {string}', async ({ agentLoginPage }, username, password) => {
  await agentLoginPage.login(username, password);
});

Then('the agent portal home page is displayed', async ({ agentPortalPage }) => {
  await expect(agentPortalPage.page).toHaveURL(/\/dfc\/agent\/?$/);
  await expect(agentPortalPage.customerSearch).toBeVisible();
  await expect(agentPortalPage.agentSearch).toBeVisible();
});

Then('the agent is shown as logged in', async ({ agentPortalPage }) => {
  await expect(agentPortalPage.loggedInAs).toBeVisible();
  await expect(agentPortalPage.userMenuBtn).toBeVisible();
});

When('the agent opens the user menu', async ({ agentPortalPage }) => {
  await agentPortalPage.userMenuBtn.click();
});

When('the agent logs out', async ({ agentPortalPage }) => {
  await agentPortalPage.userMenuBtn.click();
  await agentPortalPage.logoutLink.click();
});

Then('the agent login page shows {string}', async ({ agentLoginPage }, message) => {
  await expect(agentLoginPage.heading).toBeVisible();
  await expect(agentLoginPage.page.getByText(message, { exact: true })).toBeVisible();
});

Then('the agent login page is displayed', async ({ agentLoginPage }) => {
  await expect(agentLoginPage.page).toHaveURL(/\/dfc\/login/);
  await expect(agentLoginPage.heading).toBeVisible();
  await expect(agentLoginPage.signInBtn).toBeVisible();
});

When('the agent opens the agent portal home page directly', async ({ page }) => {
  await page.goto(agentUrl('/dfc/agent'));
});

When('the agent types {string} in the password field', async ({ agentLoginPage }, text) => {
  await agentLoginPage.password.fill(text);
  agentLoginPage.typed = text;
  await expect(agentLoginPage.password).toHaveAttribute('type', 'password');
});

When('the agent clicks show password', async ({ agentLoginPage }) => {
  await agentLoginPage.showPasswordBtn.click();
});

Then('the password field shows the typed password', async ({ agentLoginPage }) => {
  await expect(agentLoginPage.password).toHaveAttribute('type', 'text');
  await expect(agentLoginPage.password).toHaveValue(agentLoginPage.typed);
});

Then('the switch to manager link points to {string}', async ({ agentPortalPage }, url) => {
  await expect(agentPortalPage.managerLink).toHaveAttribute('href', url);
});

Then('the agent login error {string} is displayed', async ({ agentLoginPage }, message) => {
  await expect(agentLoginPage.page.getByText(message, { exact: true })).toBeVisible();
});

Then('the agent portal message {string} is displayed', async ({ agentPortalPage }, message) => {
  await expect(agentPortalPage.toast(message).first()).toBeVisible();
});

// ---------- Customer search ----------

When('the agent searches for customer {string}', async ({ agentPortalPage }, clientId) => {
  await agentPortalPage.customerSearch.fill(clientId);
  await agentPortalPage.customerSearchBtn.click();
});

Then('the customer details page is displayed', async ({ agentCustomerPage }) => {
  await expect(agentCustomerPage.page).toHaveURL(/\/dfc\/customer/);
  await expect(agentCustomerPage.name).not.toBeEmpty();
  await expect(agentCustomerPage.activityTab).toBeVisible();
});

Then("the customer's status, postcode, phone number and email are displayed", async ({ agentCustomerPage }) => {
  await expect(agentCustomerPage.status).toContainText(/Active|Blocked/);
  await expect(agentCustomerPage.postCode).toHaveText(/^[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}$/i);
  await expect(agentCustomerPage.phone).toContainText(/\+?\d{10,}/);
  await expect(agentCustomerPage.email).toHaveText(/^\S+@\S+\.\S+$/);
});

Then('the customer activity tab lists events', async ({ agentCustomerPage }) => {
  await expect(agentCustomerPage.events.first()).toBeVisible();
  agentCustomerPage.total = await agentCustomerPage.eventTotal();
  expect(agentCustomerPage.total).toBeGreaterThan(0);
});

Then('the event count matches the events shown or the page size', async ({ agentCustomerPage }) => {
  const shown = await agentCustomerPage.events.count();
  expect(shown).toBe(Math.min(agentCustomerPage.total, 25));
});

When('the agent filters customer activity by {string}', async ({ agentCustomerPage }, keyword) => {
  await expect(agentCustomerPage.events.first()).toBeVisible();
  agentCustomerPage.total = await agentCustomerPage.eventTotal();
  await agentCustomerPage.keywordFilter.fill(keyword);
  await agentCustomerPage.keywordFilter.press('Enter');
  await expect.poll(() => agentCustomerPage.eventTotal()).not.toBe(agentCustomerPage.total);
});

Then('every customer event shown contains {string}', async ({ agentCustomerPage }, keyword) => {
  const count = await agentCustomerPage.events.count();
  expect(count).toBeGreaterThan(0);
  expect(await agentCustomerPage.eventTotal()).toBe(count);
  for (let i = 0; i < count; i++) await expect(agentCustomerPage.events.nth(i)).toContainText(keyword);
});

When('the agent resets the customer activity filter', async ({ agentCustomerPage }) => {
  await agentCustomerPage.resetFilterBtn.click();
});

Then('the customer event count is back to the unfiltered total', async ({ agentCustomerPage }) => {
  await expect.poll(() => agentCustomerPage.eventTotal()).toBe(agentCustomerPage.total);
  await expect(agentCustomerPage.keywordFilter).toHaveValue('');
});

Then('no customer events are shown', async ({ agentCustomerPage }) => {
  await expect.poll(() => agentCustomerPage.eventTotal()).toBe(0);
  await expect(agentCustomerPage.events).toHaveCount(0);
});

When('the agent goes to the next page of customer activity', async ({ agentCustomerPage }) => {
  await expect(agentCustomerPage.events.first()).toBeVisible();
  agentCustomerPage.firstPage = await agentCustomerPage.events.allTextContents();
  await agentCustomerPage.nextPage.first().click();
});

Then('a different page of customer events is shown', async ({ agentCustomerPage }) => {
  await expect.poll(async () => (await agentCustomerPage.events.allTextContents()).join('|'), { timeout: 15000 })
    .not.toBe(agentCustomerPage.firstPage.join('|'));
  await expect(agentCustomerPage.events.first()).toBeVisible();
});

When('the agent opens the customer {string} tab', async ({ agentCustomerPage }, tab) => {
  await ({ Activity: agentCustomerPage.activityTab, Devices: agentCustomerPage.devicesTab, Messages: agentCustomerPage.messagesTab })[tab].click();
});

Then('the customer devices are listed or {string} is shown', async ({ agentCustomerPage }, emptyText) => {
  await expect(agentCustomerPage.devicesTab).toHaveAttribute('aria-expanded', 'true');
  const devices = agentCustomerPage.page.locator('#devices').getByRole('tab');
  await expect(devices.first().or(agentCustomerPage.page.getByText(emptyText))).toBeVisible();
});

Then("the customer's conversations are listed with reference, subject and account", async ({ agentCustomerPage }) => {
  const rows = agentCustomerPage.page.locator('#messages').getByRole('tab');
  await expect(rows.first()).toBeVisible();
  await expect(rows.first()).toHaveText(/\d{6}\s+.+\s+\d{8}\s+\d{1,2} \w{3} \d{4}/);
});

Then('the send new message button is available', async ({ agentCustomerPage }) => {
  await expect(agentCustomerPage.sendNewMessageBtn.first()).toBeVisible();
});

// ---------- Agents ----------

When('the agent opens {string}', async ({ agentPortalPage }, item) => {
  await agentPortalPage.nav[item].click();
});

Then('the agents list shows the total number of agents', async ({ agentPortalPage }) => {
  const total = await agentPortalPage.totalAgents();
  expect(total).toBeGreaterThan(0);
  expect(await agentPortalPage.resultCount()).toBe(total);
  agentPortalPage.total = total;
});

Then("each listed agent shows a username, date added, permissions and status", async ({ agentPortalPage }) => {
  const count = await agentPortalPage.agentRows.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    const row = agentPortalPage.agentRows.nth(i);
    await expect(row).toContainText(/Added \w{3} \d{1,2}, \d{4}/);
    await expect(row).toContainText(/\d+ permissions?/);
    await expect(row).toContainText(/Active|Blocked/);
  }
});

When('the agent filters agents by {string}', async ({ agentPortalPage }, text) => {
  await agentPortalPage.agentFilter.fill(text);
  await agentPortalPage.agentFilter.press('Enter');
});

When('the agent searches for agent {string}', async ({ agentPortalPage }, text) => {
  await agentPortalPage.agentSearch.fill(text);
  await agentPortalPage.agentSearchBtn.click();
  await expect(agentPortalPage.agentsHeading).toBeVisible();
});

Then('only agents matching {string} are listed', async ({ agentPortalPage }, text) => {
  await expect(agentPortalPage.agentFilter).toHaveValue(text);
  await expect.poll(() => agentPortalPage.resultCount()).toBeGreaterThan(0);
  const count = await agentPortalPage.agentRows.count();
  expect(count).toBe(Math.min(await agentPortalPage.resultCount(), count));
  for (let i = 0; i < count; i++) await expect(agentPortalPage.agentRows.nth(i)).toContainText(text, { ignoreCase: true });
});

Then('no agents are listed', async ({ agentPortalPage }) => {
  await expect.poll(() => agentPortalPage.resultCount()).toBe(0);
  await expect(agentPortalPage.agentRows).toHaveCount(0);
});

When('the agent exports the agents to CSV', async ({ agentPortalPage }) => {
  const [download] = await Promise.all([agentPortalPage.page.waitForEvent('download'), agentPortalPage.exportCsvLink.click()]);
  agentPortalPage.download = { name: download.suggestedFilename(), content: fs.readFileSync(await download.path(), 'utf8') };
});

Then('a CSV file of agents is downloaded', async ({ agentPortalPage }) => {
  const { name, content } = agentPortalPage.download;
  expect(name).toMatch(/\.csv$/i);
  const lines = content.replace(/^﻿/, '').trim().split(/\r?\n/);
  expect(lines.length).toBeGreaterThan(1);
  expect(content).toContain(process.env.AGENT_USERNAME);
});

When('the agent opens the New Agent form', async ({ agentPortalPage }) => {
  agentPortalPage.total = await agentPortalPage.totalAgents();
  await agentPortalPage.newAgentBtn.click();
  await expect(agentPortalPage.newAgentDialog).toBeVisible();
});

Then('the New Agent form shows username, first name, last name, email, password and confirm password', async ({ agentPortalPage }) => {
  const dialog = agentPortalPage.newAgentDialog;
  for (const name of ['Username', 'First name', 'Last name', 'Email address', 'Password', 'Confirm password']) {
    await expect(dialog.getByRole('textbox', { name, exact: true })).toBeVisible();
  }
  await expect(dialog.getByText('Minimum of 8 characters')).toBeVisible();
});

When('the agent cancels the New Agent form', async ({ agentPortalPage }) => {
  await agentPortalPage.newAgentCancelBtn.click();
});

Then('the New Agent form is closed', async ({ agentPortalPage }) => {
  await expect(agentPortalPage.newAgentDialog).toBeHidden();
});

Then('the total number of agents is unchanged', async ({ agentPortalPage }) => {
  await agentPortalPage.page.reload();
  expect(await agentPortalPage.totalAgents()).toBe(agentPortalPage.total);
});

When('the agent continues the New Agent form without entering any details', async ({ agentPortalPage }) => {
  await agentPortalPage.newAgentContinueBtn.click();
});

Then('the New Agent form shows {string} for all {int} fields', async ({ agentPortalPage }, message, count) => {
  await expect(agentPortalPage.newAgentDialog.getByText(message, { exact: true })).toHaveCount(count);
});

Then('the New Agent form is still open', async ({ agentPortalPage }) => {
  await expect(agentPortalPage.newAgentDialog).toBeVisible();
});

// ---------- Your account ----------

Then('the agent account shows the username, email, last login and status', async ({ page }) => {
  await expect(page.locator('dt:has-text("Username:") + dd')).toHaveText(process.env.AGENT_USERNAME);
  await expect(page.locator('dt:has-text("Email:") + dd')).toContainText(/\S+@\S+\.\S+/);
  await expect(page.locator('dt:has-text("Last login:") + dd')).not.toBeEmpty();
  await expect(page.locator('body').getByText('Active', { exact: true }).first()).toBeVisible();
});

Then('the agent account activity lists events with a total count', async ({ agentPortalPage }) => {
  await expect.poll(() => agentPortalPage.resultCount()).toBeGreaterThan(0);
  await expect(agentPortalPage.page.locator('body').getByRole('tablist').first().getByRole('tab').first()).toBeVisible();
});

When('the agent opens the {string} tab on their account', async ({ page }, tab) => {
  await page.locator('body').getByRole('navigation').getByRole('link', { name: tab }).click();
});

Then('the agent permissions include {string}, {string} and {string}', async ({ page }, ...roles) => {
  for (const role of roles) await expect(page.getByRole('checkbox', { name: new RegExp(role) }).first()).toBeVisible();
});

When('the agent opens edit details', async ({ agentPortalPage }) => {
  await agentPortalPage.editDetailsLink.click();
  await expect(agentPortalPage.editDetailsDialog).toBeVisible();
});

Then("the edit details dialog shows the agent's username and email", async ({ agentPortalPage }) => {
  const dialog = agentPortalPage.editDetailsDialog;
  await expect(dialog.getByRole('textbox', { name: 'Username:' })).toHaveValue(process.env.AGENT_USERNAME);
  await expect(dialog.getByRole('textbox', { name: 'Email address:' })).toHaveValue(/\S+@\S+\.\S+/);
});

When('the agent cancels edit details', async ({ agentPortalPage }) => {
  await agentPortalPage.editDetailsCancelBtn.click();
});

Then('the edit details dialog is closed', async ({ agentPortalPage }) => {
  await expect(agentPortalPage.editDetailsDialog).toBeHidden();
});

When('the agent opens change password', async ({ agentPortalPage }) => {
  await agentPortalPage.changePasswordLink.click();
  await expect(agentPortalPage.changePasswordDialog).toBeVisible();
});

Then('the change password dialog asks for the current, new and confirm passwords', async ({ agentPortalPage }) => {
  const dialog = agentPortalPage.changePasswordDialog;
  for (const name of ['Current password:', 'New password:', 'Confirm password']) {
    await expect(dialog.getByRole('textbox', { name })).toBeVisible();
  }
  await expect(dialog.getByText('Passwords must be over 8 characters long')).toBeVisible();
});

When('the agent cancels change password', async ({ agentPortalPage }) => {
  await agentPortalPage.changePasswordCancelBtn.click();
});

Then('the change password dialog is closed', async ({ agentPortalPage }) => {
  await expect(agentPortalPage.changePasswordDialog).toBeHidden();
});

// ---------- Messaging ----------

Then('the {string} and {string} tabs are displayed', async ({ agentPortalPage }) => {
  await expect(agentPortalPage.messagesHeading).toBeVisible();
  await expect(agentPortalPage.myMessagesTab).toBeVisible();
  await expect(agentPortalPage.allMessagesTab).toBeVisible();
  await expect(agentPortalPage.refreshBtn.first()).toBeVisible();
});

When('the agent opens the All messages tab', async ({ agentPortalPage }) => {
  await agentPortalPage.allMessagesTab.click();
});

Then('customer conversations are listed with reference, subject, account and date', async ({ agentPortalPage }) => {
  await expect(agentPortalPage.allMessagesTab).toHaveAttribute('aria-expanded', 'true');
  const rows = agentPortalPage.page.locator('body').getByRole('tab').filter({ hasText: /\d{6}/ });
  await expect(rows.first()).toBeVisible();
  await expect(rows.first()).toHaveText(/\d{6}\s+.+\s+\d{8}\s+\d{1,2} \w{3} \d{4} \d{2}:\d{2}/);
});

Then('the home page messages section is displayed', async ({ agentPortalPage }) => {
  await expect(agentPortalPage.homeMessagesHeading).toBeVisible();
});
