export class AccountsPage {
  constructor(page) {
    this.page = page;

    // Header and main menu
    this.greeting = page.getByRole('banner').getByText(/^Hi/);
    this.customerName = page.getByRole('banner').locator('strong');
    this.signOutBtn = page.getByRole('button', { name: 'Sign out' });
    this.menu = {
      'My Accounts': page.locator('#accounts-menu-item'),
      'My Services': page.locator('#services-menu-item'),
      'My Messages': page.locator('#messaging-twoway-item'),
      'Move Money': page.locator('#move-money-menu-item'),
      'Apply': page.locator('#short-apply-menu-item'),
      'Help': page.locator('#help-nav-menu'),
    };

    // Accounts list
    this.heading = page.getByRole('heading', { name: 'Accounts', level: 1 });
    this.activeBtn = page.locator('#filter-active-btn');
    this.closedBtn = page.locator('#filter-closed-btn');
    this.balanceNotice = page.getByRole('alert').filter({ hasText: 'Your available balance may not show your most recent transactions.' });
    this.accountHeadings = page.getByRole('main').getByRole('heading', { level: 2 });
    this.accountDetailsLinks = page.getByRole('link', { name: /^View Account details for / });
    this.firstAccountDetailsLink = page.locator('#account-list-show-details-link-0');

    // Accounts list cards
    this.firstCardName = page.getByRole('main').getByRole('heading', { level: 2 }).first();
    this.firstCardNumber = page.getByRole('main').getByText(/^\d{8}$/).first();
    this.firstCardBalance = page.locator('main dt:has-text("Your current balance is") + dd').first();

    // Account details
    this.detailsHeading = page.getByRole('main').getByRole('heading', { level: 1 });
    this.detailsAccountNumber = page.getByRole('main').getByText(/^\d{8}$/).first();
    this.detailsBalance = page.locator('main dt:has-text("Your current balance is") + dd');
    this.maturedBanner = page.getByText(/Your fixed rate deposit account has now matured/);
    this.viewMaturityOptionsLink = page.getByRole('link', { name: 'View maturity options' });
    this.accountOptions = page.locator('#account-support-dropdown');
    this.sidebar = page.getByRole('region', { name: 'List of links to your accounts' });
    this.sidebarLinks = this.sidebar.getByRole('link');
    this.sidebarCurrent = this.sidebar.getByRole('link', { name: /^You are currently viewing / });
    this.sidebarOthers = this.sidebar.getByRole('link', { name: /^Click here to go to / });
    this.summaryTab = page.locator('#summary-tab');
    this.transactionsTab = page.locator('#transactions-tab');
    this.summaryPanel = page.getByRole('tabpanel', { name: 'Summary' });
    this.transactionsPanel = page.getByRole('tabpanel', { name: 'Transactions' });

    // Transactions
    this.sortByDateBtn = page.locator('#sort-by-date');
    this.downloadStatementBtn = page.locator('#download-statement');
    this.printBtn = page.getByRole('button', { name: 'Print transactions' });
    this.exportLink = page.getByRole('link', { name: 'Export transactions' });
    this.startDate = page.locator('#startDate');
    this.endDate = page.locator('#endDate');
    this.updateTransactionsBtn = page.locator('#transaction-details-submit-current');
    this.transactionDates = this.transactionsPanel.getByRole('term').filter({ hasText: 'Transaction date:' });
    this.noTransactions = page.getByText('There are no transactions available.');
    this.startDateError = page.locator('#error-startDate-validation');
    this.endDateError = page.locator('#error-endDate-validation');

    // Signed out
    this.signedOutHeading = page.getByRole('heading', { name: 'Signed out', level: 1 });
  }

  // "Transaction date: 1st October 2026" -> Date
  async transactionDateList() {
    const texts = await this.transactionDates.allTextContents();
    return texts.map(t => {
      const m = t.match(/(\d{1,2})(?:st|nd|rd|th)\s+(\w+)\s+(\d{4})/);
      return new Date(`${m[1]} ${m[2]} ${m[3]} UTC`);
    });
  }
}
