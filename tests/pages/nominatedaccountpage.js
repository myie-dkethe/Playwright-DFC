export class NominatedAccountPage {
  constructor(page) {
    this.page = page;

    // Move Money -> Nominated Accounts
    this.moveMoneyMenu = page.locator('#move-money-menu-item');
    this.moveMoneyHeading = page.getByRole('heading', { name: 'Move money', level: 1 });
    this.nominatedAccountsLink = page.getByRole('link', { name: 'Nominated Accounts' });

    // Nominated account screen
    this.heading = page.getByRole('heading', { name: 'Your nominated account', level: 1 });
    this.withdrawalAccount = page.locator('#accountType');
    this.accountDetailsHeading = page.getByRole('heading', { name: 'Account details', level: 2 });
    this.accountHolderName = page.locator('dt:has-text("Account holder name") + dd');
    this.accountNumber = page.locator('dt:has-text("Account number") + dd');
    this.sortCode = page.locator('dt:has-text("Sort code") + dd');
    this.changeDetailsBtn = page.locator('#change-details-button');
    this.backToAccountsBtn = page.locator('#back-to-accounts-button');

    // Message confirmation (kept from the original page object)
    this.confirmationSection = page.locator('#new-message-confirmation');
    this.returnToMessagesBtn = page.locator('#new-message-confirmation-back');
    this.contactUsLink = page.locator('#link-contact-us');
  }
}
