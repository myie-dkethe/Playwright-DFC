export class NoticeToWithdrawPage {
  constructor(page) {
    this.page = page;
    this.accountsMenu = page.locator('#accounts-menu-item');
    this.noticeToWithdrawLink = page.locator('#account-list-notice-to-withdraw-link-0');

    // Summary screen
    this.heading = page.getByRole('heading', { name: 'Notice to withdraw', level: 1 });
    this.summaryAccountSelect = page.locator('#accountType');
    this.createNoticeBtn = page.locator('#create-notice-button');
    this.updateWithdrawalsBtn = page.locator('#change-details-button');
    this.backToAccountsBtn = page.locator('#back-to-accounts-button');

    // Step 1: withdrawal details
    this.accountSelect = page.locator('#accountType');
    this.balance = page.locator('dt:has-text("Balance") + dd').first();
    this.noticePeriod = page.locator('dt:has-text("Notice period") + dd');
    this.nominatedAccountHolder = page.locator('dt:has-text("Account holder name") + dd');
    this.closeAccountCheckbox = page.locator('#close-account');
    this.closeAccountLabel = page.locator('#close-account-label');
    this.withdrawalReason = page.locator('#withdrawalReason');
    this.amount = page.locator('#amount');
    this.continueBtn = page.locator('#create-new-notice');
    this.cancelBtn = page.locator('#cancel-notice-to-withdraw');
    this.reasonError = page.locator('#error-withdrawalReason-validation');
    this.amountError = page.locator('#error-amount-validation');

    // Step 2: review - Confirm is only ever asserted, never clicked
    this.reviewHeading = page.getByRole('heading', { name: 'Confirm notice to withdraw', level: 1 });
    this.reviewFrom = page.locator('dt:has-text("From") + dd');
    this.reviewTo = page.locator('dt:has-text("To") + dd');
    this.reviewAmount = page.locator('dt:has-text("Amount") + dd');
    this.reviewCloseMessage = page.getByText('You have requested that the account is closed with this withdrawal.');
    this.confirmBtn = page.locator('#confirm-make-withdrawal');
    this.reviewCancelBtn = page.locator('#cancel-create-new-notice');

    // Update withdrawals -> secure message
    this.messageSubject = page.locator('dt:has-text("Subject") + dd');
    this.sendMessageBtn = page.locator('#messaging-twoway-send-message');
  }

  async balanceAsNumber() {
    const text = await this.balance.textContent();
    return Number(text.replace(/[^0-9.]/g, ''));
  }
}
