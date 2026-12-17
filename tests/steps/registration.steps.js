import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { test } from '../fixture/fixtures';
import { JOURNEYS } from '../pages/registrationpage';

const { Given, When, Then } = createBdd(test);

// Valid-looking details that don't belong to any customer.
const NON_MATCHING_PERSON = {
  firstName: 'Zqxwvut', lastName: 'Nonexistent', day: '01', month: '01', year: '1980', postCode: 'SW1A 1AA',
};

Given('the user is on the {string} page', async ({ registrationPage }, journey) => {
  if (!JOURNEYS[journey]) throw new Error(`Unknown journey "${journey}"`);
  await registrationPage.page.goto(process.env.URL);
  if (journey === 'registration') await registrationPage.registerBtn.click();
  if (journey === 'forgotten username') await registrationPage.forgottenUsernameLink.click();
  if (journey === 'forgotten password') await registrationPage.forgottenPasswordLink.click();
  await expect(registrationPage.page).toHaveURL(new RegExp(JOURNEYS[journey].path));
  await expect(registrationPage.heading(journey)).toBeVisible();
  registrationPage.journey = journey;
});

Then('the {string} page shows {int} steps', async ({ registrationPage }, journey, steps) => {
  await expect(registrationPage.heading(journey)).toBeVisible();
  await expect(registrationPage.breadcrumbSteps).toHaveCount(steps);
  await expect(registrationPage.breadcrumbSteps.first()).toContainText('Personal details');
});

Then('the registration important notice about the security code is displayed', async ({ registrationPage }) => {
  await expect(registrationPage.importantAlert).toContainText('security code');
});

Then('the personal details fields are displayed', async ({ registrationPage }) => {
  for (const field of [registrationPage.firstName, registrationPage.lastName, registrationPage.dobDay,
    registrationPage.dobMonth, registrationPage.dobYear, registrationPage.postCode]) {
    await expect(field).toBeVisible();
    await expect(field).toBeEmpty();
  }
  await expect(registrationPage.continueBtn).toBeVisible();
  await expect(registrationPage.cancelBtn).toBeVisible();
});

When('the user enters personal details with {string} set to {string}', async ({ registrationPage }, field, value) => {
  const details = { ...NON_MATCHING_PERSON };
  if (field === 'first name') details.firstName = value;
  else if (field === 'last name') details.lastName = value;
  else if (field === 'postcode') details.postCode = value;
  else if (field === 'date of birth') [details.day, details.month, details.year] = value.split('/');
  else throw new Error(`Unknown field "${field}"`);
  await registrationPage.fillPersonalDetails(details);
});

When('the user enters personal details that do not match a customer', async ({ registrationPage }) => {
  await registrationPage.fillPersonalDetails(NON_MATCHING_PERSON);
});

When('the user clicks continue on the personal details step', async ({ registrationPage }) => {
  await registrationPage.continueBtn.click();
});

When('the user clicks cancel on the personal details step', async ({ registrationPage }) => {
  await registrationPage.cancelBtn.click();
});

Then('the {string} error {string} is displayed', async ({ registrationPage }, field, message) => {
  await expect(registrationPage.errorFor(field)).toHaveText(message);
});

Then('the user remains on the personal details step', async ({ registrationPage }) => {
  await expect(registrationPage.firstName).toBeVisible();
  await expect(registrationPage.accountNumber).toHaveCount(0);
});

Then('the account details step is displayed', async ({ registrationPage }) => {
  await expect(registrationPage.accountDetailsHeading).toBeVisible();
  await expect(registrationPage.accountNumber).toBeVisible();
});

When('the user enters the nominated account number {string}', async ({ registrationPage }, accountNumber) => {
  await registrationPage.accountNumber.fill(accountNumber);
});

When('the user clicks continue on the account details step', async ({ registrationPage }) => {
  await registrationPage.continueBtn.click();
});

Then('the "details do not match our records" message is displayed', async ({ registrationPage }) => {
  await expect(registrationPage.noMatchAlert).toBeVisible();
  await expect(registrationPage.firstName).toBeVisible(); // the app sends the user back to the personal details step
});
