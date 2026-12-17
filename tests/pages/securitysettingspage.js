// Read-only coverage: tests never click "Save changes" on this page,
// because a successful save would change the test user's sign-in credentials.
export class SecuritySettingsPage {
  constructor(page) {
    this.page = page;
    this.securitySettingsLink = page.locator('#security-details-link');
    this.heading = page.getByRole('heading', { name: 'Security details', level: 1 });
    this.currentUsername = page.getByRole('main').locator('p:has-text("Your current username is") strong');
    this.usernameRules = page.getByText(/between 6 and 23 characters and must include an uppercase letter and a number/);
    this.passwordRules = page.getByText(/between 8 and 50 characters, and must include lower and uppercase letters, a number and a special character/);
    this.passcodeRules = page.getByText(/Your passcode must be at least 6 numbers long/);
    this.newUsername = page.locator('#username');
    this.newPassword = page.locator('#password');
    this.confirmPassword = page.locator('#confirmPassword');
    this.newPasscode = page.locator('#memorableNumber');
    this.confirmPasscode = page.locator('#confirmMemorableNumber');
    this.saveChangesBtn = page.locator('#security-details-submit');
    this.cancelBtn = page.locator('#security-details-cancel');
  }
}
