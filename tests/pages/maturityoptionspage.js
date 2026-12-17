export class MaturityOptionsPage {
  constructor(page) {
    this.page = page;
    this.accountsMenu = page.locator('#accounts-menu-item');
    this.viewMaturityOptionsLink = page.getByRole('link', { name: 'View maturity options' });

    // Options screen
    this.heading = page.getByRole('heading', { name: 'Your savings maturity options', level: 1 });
    this.accountNumber = page.locator('dt:has-text("Account number") + dd').first();
    this.availableBalance = page.locator('dt:has-text("Available balance") + dd');
    this.newAccountOption = page.locator('#select-a-new-account');
    this.entireBalanceOption = page.locator('#entire-balance');
    this.partialBalanceOption = page.locator('#partial-balance');
    this.amount = page.locator('#amount');
    this.continueBtn = page.locator('#create-new-notice');
    this.cancelBtn = page.locator('#cancel-notice-to-maturity-options');
    this.secureMessageLink = page.locator('#maturity-options-new-message');
    this.optionError = page.getByRole('alert').filter({ hasText: 'Please confirm your option' });
    this.amountError = page.locator('#error-amount-validation');

    // Product list screen (new account / remaining funds)
    this.productListHeading = page.getByRole('heading', { level: 1, name: /^Transfer (all|remaining) funds into a new account$/ });
    this.productSelectButtons = page.locator('button[id^="Select-button-"]');
    this.backToOptionsBtn = page.getByRole('button', { name: 'Back to options' });

    // Review screen - the submit button is only ever asserted, never clicked
    this.reviewHeading = page.getByRole('heading', { name: 'Review transfer', level: 1 });
    this.reviewProductName = page.locator('dt:has-text("Product name") + dd');
    this.reviewAmount = page.locator('dt:has-text("Amount") + dd');
    this.reviewAccountHolder = page.locator('dt:has-text("Account holder name") + dd');
    this.submitBtn = page.locator('#confirm-make-withdrawal');
    this.reviewCancelBtn = page.locator('#cancel-create-new-notice');
  }

  async balanceAsNumber() {
    const text = await this.availableBalance.textContent();
    return Number(text.replace(/[^0-9.]/g, ''));
  }
}
