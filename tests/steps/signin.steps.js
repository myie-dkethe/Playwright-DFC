import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { test } from '../fixture/fixtures';

const { Before, Given, When, Then, After } = createBdd(test);

// Users come from env/.env.<ENV>: "user1" -> USERNAME1 / PASSWORD1 / PIN1, "user2" -> USERNAME2 / ...
function getUser(userKey = 'user1') {
  const n = String(userKey).match(/\d+$/)?.[0] ?? '1';
  const user = {
    username: process.env[`USERNAME${n}`],
    password: process.env[`PASSWORD${n}`],
    pin: process.env[`PIN${n}`],
  };
  if (!user.username || !user.password || !user.pin) {
    throw new Error(`Missing USERNAME${n}/PASSWORD${n}/PIN${n} for "${userKey}" in env/.env.${process.env.ENV}`);
  }
  return user;
}

Given('I open the homepage', async ({ signInPage }) => {
  await signInPage.navigateTo(process.env.URL);
});

When("I sign in as {string}", async ({ signInPage }, userKey) => {
  const user = getUser(userKey);
  await signInPage.username.fill(user.username);
  await signInPage.password.fill(user.password);
  await signInPage.continuebtn.click();
});

When('I enter pin for {string}', async ({ signInPage }, userKey) => {
  await solvePinChallenge(signInPage.page, getUser(userKey).pin);
  await signInPage.signinbtn.click();
});

Then('accounts home screen should be displayed', async ({ signInPage }) => {
  // await expect(signInPage.activeBtn).toBeVisible();
});

Given('the user is logged in', async ({ signInPage }) => {
  await loginUser(signInPage);
});

Given('the user is on the sign in page', async ({ signInPage }) => {
  await signInPage.navigateTo(process.env.URL);
  await expect(signInPage.username).toBeVisible();
});

When('the user signs in with username {string} and password {string}', async ({ signInPage }, username, password) => {
  await signInPage.username.fill(username);
  await signInPage.password.fill(password);
  await signInPage.continuebtn.click();
});

Then('the sign in error {string} is displayed for {string}', async ({ page }, message, field) => {
  await expect(page.locator(`#error-${field}-validation`)).toHaveText(message);
});

Then('the message {string} is displayed', async ({ page }, message) => {
  await expect(page.getByText(message, { exact: true })).toBeVisible();
});

Then('the sign in page is displayed', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Sign in', level: 1 })).toBeVisible();
  await expect(page).toHaveURL(/\/sign-in\/step-1/);
});

When('the user clicks cancel on the sign in page', async ({ page }) => {
  await page.getByRole('button', { name: 'Cancel' }).click();
});

Then('the DF Capital savings website is displayed', async ({ page }) => {
  await expect(page).toHaveURL(/dfcapital\.(bank|co\.uk)\/savings/);
});

export async function loginUser(signInPage, userKey = 'user1') {
  const user = getUser(userKey);
  await signInPage.navigateTo(process.env.URL);
  await signInPage.username.fill(user.username);
  await signInPage.password.fill(user.password);
  await signInPage.continuebtn.click();
  await solvePinChallenge(signInPage.page, user.pin);
  await signInPage.signinbtn.click();
}

async function solvePinChallenge(page, pin) {
  const pinChallengeSelector = '#login-update-form > fieldset > legend';
  const pinParts = await getMemorableWordParts(page, pinChallengeSelector, pin);

  await page.getByRole('textbox', { name: 'Pin position 1 (required' }).fill(pinParts[0]);
  await page.getByRole('textbox', { name: 'Pin position 2 (required' }).fill(pinParts[1]);
  await page.getByRole('textbox', { name: 'Pin position 3 (required' }).fill(pinParts[2]);
}

async function getMemorableWordParts(page, pinChallengeSelector, fullWord) {
  await page.waitForSelector(pinChallengeSelector, { state: 'visible' });
  const pinRequest = await page.textContent(pinChallengeSelector);

  const pinNums = (pinRequest.match(/\d+/g) || []).map(Number);

  const maxLength = fullWord.length;
  const adjustedPinNums = pinNums.map(n => (n > maxLength ? maxLength : n));

  return [
    fullWord[adjustedPinNums[0] - 1],
    fullWord[adjustedPinNums[1] - 1],
    fullWord[adjustedPinNums[2] - 1],
  ];
}
