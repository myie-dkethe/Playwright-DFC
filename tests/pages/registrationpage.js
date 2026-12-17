// Registration, Forgotten username and Forgotten password share the same
// two-step identity check: personal details, then nominated account number.
export const JOURNEYS = {
  'registration': { heading: 'Registration', path: '/registration/register', steps: 3 },
  'forgotten username': { heading: 'Forgotten username', path: '/forgotten-username/retrieve', steps: 2 },
  'forgotten password': { heading: 'Forgotten password or passcode', path: '/forgotten-password/retrieve', steps: 3 },
};

export class RegistrationPage {
  constructor(page) {
    this.page = page;

    // Entry points on the sign-in page
    this.registerBtn = page.getByRole('button', { name: 'Register' });
    this.forgottenUsernameLink = page.getByRole('link', { name: 'Forgotten your username?' });
    this.forgottenPasswordLink = page.getByRole('link', { name: 'Forgotten your password?' });

    this.breadcrumbSteps = page.getByRole('navigation', { name: 'breadcrumb' }).getByRole('listitem');
    this.importantAlert = page.getByRole('alert').filter({ hasText: 'Important:' });

    // Step 1: personal details
    this.firstName = page.locator('#firstname');
    this.lastName = page.locator('#lastname');
    this.dobDay = page.locator('#b_day-day');
    this.dobMonth = page.locator('#b_day-month');
    this.dobYear = page.locator('#b_day-year');
    this.postCode = page.locator('#postcode');
    this.continueBtn = page.locator('#personal-details-submit');
    this.cancelBtn = page.locator('#personal-details-cancel');

    this.firstNameError = page.locator('#error-firstname-validation');
    this.lastNameError = page.locator('#error-lastname-validation');
    this.dateOfBirthError = page.locator('#error-b_day-validation');
    this.postCodeError = page.locator('#error-postcode-validation');

    // Step 2: account details
    this.accountDetailsHeading = page.getByRole('heading', { name: 'Account details', level: 2 });
    this.accountNumber = page.locator('#account_number');
    this.accountNumberError = page.locator('#error-account_number-validation');
    this.step2CancelBtn = page.locator('#registration-unsuccess-home-button');
    this.noMatchAlert = page.getByRole('alert').filter({ hasText: 'The details you have entered do not match our records. Please try again.' });
  }

  heading(journey) {
    return this.page.getByRole('heading', { name: JOURNEYS[journey].heading, level: 1 });
  }

  errorFor(field) {
    const map = {
      'first name': this.firstNameError,
      'last name': this.lastNameError,
      'date of birth': this.dateOfBirthError,
      'postcode': this.postCodeError,
      'account number': this.accountNumberError,
    };
    if (!map[field]) throw new Error(`Unknown field "${field}"`);
    return map[field];
  }

  async fillPersonalDetails({ firstName, lastName, day, month, year, postCode }) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.dobDay.fill(day);
    await this.dobMonth.fill(month);
    await this.dobYear.fill(year);
    await this.postCode.fill(postCode);
  }
}
