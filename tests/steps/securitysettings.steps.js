import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { test } from '../fixture/fixtures';

const { Given, When, Then } = createBdd(test);

// Read-only: none of these steps clicks "Save changes".

Given('the user opens security settings from My Services', async ({ page, securitySettingsPage }) => {
  await page.locator('#services-menu-item').click();
  await securitySettingsPage.securitySettingsLink.click();
  await expect(securitySettingsPage.heading).toBeVisible();
});

Then('the current username is displayed', async ({ securitySettingsPage }) => {
  await expect(securitySettingsPage.currentUsername).toHaveText(process.env.USERNAME1);
});

Then('the username, password and passcode rules are displayed', async ({ securitySettingsPage }) => {
  await expect(securitySettingsPage.usernameRules).toBeVisible();
  await expect(securitySettingsPage.passwordRules).toBeVisible();
  await expect(securitySettingsPage.passcodeRules).toBeVisible();
});

Then('the new username, password and passcode fields are empty', async ({ securitySettingsPage }) => {
  for (const field of [securitySettingsPage.newUsername, securitySettingsPage.newPassword, securitySettingsPage.confirmPassword,
    securitySettingsPage.newPasscode, securitySettingsPage.confirmPasscode]) {
    await expect(field).toBeVisible();
    await expect(field).toHaveValue('');
  }
  await expect(securitySettingsPage.saveChangesBtn).toBeVisible();
});

Then('the new password and passcode fields are masked', async ({ securitySettingsPage }) => {
  for (const field of [securitySettingsPage.newPassword, securitySettingsPage.confirmPassword,
    securitySettingsPage.newPasscode, securitySettingsPage.confirmPasscode]) {
    await expect(field).toHaveAttribute('type', 'password');
  }
});

When('the user enters {string} as the new username', async ({ securitySettingsPage }, username) => {
  await securitySettingsPage.newUsername.fill(username);
});

When('the user cancels security settings', async ({ securitySettingsPage }) => {
  await securitySettingsPage.cancelBtn.click();
});
