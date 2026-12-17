// QA agent portal (back office). Base URL: AGENT_URL, e.g. https://agent.qa-dfcapital.com/dfc/agent
export const agentUrl = (path = '/dfc/agent') => new URL(path, process.env.AGENT_URL || 'https://agent.qa-dfcapital.com/dfc/agent').toString();

export class AgentLoginPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Welcome, Please enter your details to login', level: 1 });
    this.username = page.locator('#AgentUsername');
    this.password = page.locator('#Password');
    this.showPasswordBtn = page.getByRole('button', { name: 'Show Password' });
    this.rememberMe = page.locator('#RememberMe');
    this.signInBtn = page.locator('#signin');
  }

  async open() {
    await this.page.goto(agentUrl('/dfc/login'));
    await this.heading.waitFor();
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.signInBtn.click();
  }
}

export class AgentPortalPage {
  constructor(page) {
    this.page = page;

    // Layout
    this.loggedInAs = page.getByRole('navigation').getByText('You are logged in as');
    this.userMenuBtn = page.getByRole('navigation').getByRole('button').first(); // shows the agent's name
    this.logoutLink = page.getByRole('navigation').getByRole('link', { name: 'Log out' }); // only shown once the user menu is open
    this.managerLink = page.locator('#InteractManagerlink');
    this.nav = {
      'Home': page.locator('#home-link'),
      'Messaging': page.locator('#messaging-link'),
      'Your account': page.locator('#account-link'),
      'Agents / Admins': page.locator('#agents-link'),
    };
    this.toast = text => page.getByText(text, { exact: true });

    // Home
    this.customerSearch = page.locator('#CustomerId');
    this.customerSearchBtn = page.locator('#cust-search-btn');
    this.agentSearch = page.locator('#agentSearch');
    this.agentSearchBtn = page.locator('#agent-search-btn');
    this.homeMessagesHeading = page.getByRole('heading', { name: 'Messages', level: 2 });

    // Agents list
    this.agentsHeading = page.getByRole('heading', { level: 1, name: /^Agents/ });
    this.newAgentBtn = page.getByRole('button', { name: 'New Agent / Admin' });
    this.exportCsvLink = page.getByRole('link', { name: 'Export to CSV' });
    this.agentFilter = page.getByRole('textbox', { name: 'Filter by Agent username or email' });
    this.agentRows = page.locator('#agent-list-accordion').getByRole('link').filter({ hasText: /Added/ });
    this.showBlockedAgents = page.getByRole('checkbox', { name: /Show blocked agents/ });

    // New agent dialog - "Continue" is only used with empty fields (validation); an agent is never created
    this.newAgentDialog = page.getByRole('dialog').filter({ has: page.getByRole('heading', { name: 'New Agent', level: 4 }) });
    this.newAgentContinueBtn = page.locator('#createAgentRolesContinue');
    this.newAgentCancelBtn = page.locator('#createAgentForm-cancel');

    // Your account
    this.editDetailsLink = page.getByRole('link', { name: 'Edit details' });
    this.changePasswordLink = page.getByRole('link', { name: 'Change password' });
    this.editDetailsDialog = page.getByRole('dialog').filter({ has: page.getByRole('heading', { name: 'Edit details' }) });
    this.changePasswordDialog = page.getByRole('dialog').filter({ has: page.getByRole('heading', { name: 'Change password' }) });
    this.editDetailsCancelBtn = page.locator('#editDetailsForm-cancel');
    this.changePasswordCancelBtn = page.locator('#changePasswordForm-cancel');

    // Messaging
    this.messagesHeading = page.getByRole('heading', { name: 'Messages', level: 1 });
    this.myMessagesTab = page.getByRole('link', { name: 'My messages' });
    this.allMessagesTab = page.getByRole('link', { name: /^All messages/ });
    this.refreshBtn = page.getByRole('button', { name: 'Refresh' });
    this.conversationRows = page.locator('body').getByRole('tab');
  }

  // "Your filter returned N agents" / "Your search returned N events."
  async resultCount() {
    const alert = this.page.locator('.alert-info').filter({ hasText: /(filter|search) returned/ }).first();
    await alert.waitFor();
    return Number((await alert.textContent()).match(/returned\s+(\d+)/)[1]);
  }

  // "Agents 51 total agents" - the total renders a moment after the heading
  async totalAgents() {
    await this.agentsHeading.filter({ hasText: /\d+ total agents/ }).waitFor();
    return Number((await this.agentsHeading.textContent()).match(/(\d+) total agents/)[1]);
  }
}

export class AgentCustomerPage {
  constructor(page) {
    this.page = page;
    this.name = page.locator('body').getByRole('heading', { level: 1 });
    this.status = page.locator('body').getByRole('link', { name: /^(Active|Blocked)$/ }); // never clicked: toggles the block
    this.postCode = page.locator('dt:has-text("Post code:") + dd');
    this.phone = page.locator('dt:has-text("Phone number:") + dd');
    this.email = page.locator('dt:has-text("Email:") + dd');
    this.activityTab = page.locator('a[href="#activity"]');
    this.devicesTab = page.locator('a[href="#devices"]');
    this.messagesTab = page.locator('a[href="#messages"]');
    this.keywordFilter = page.locator('#filterBy');
    this.resetFilterBtn = page.getByRole('button', { name: /Reset Filter/i });
    this.events = page.locator('#customer-activity-accordion').getByRole('tab');
    this.nextPage = page.getByRole('link', { name: '›', exact: true });
    this.noDevices = page.getByText('There are no devices registered');
    this.sendNewMessageBtn = page.getByRole('button', { name: 'Send new message' });
  }

  // The "N events" text sits inside the activity toolbar rather than its own element.
  async eventTotal() {
    const text = await this.page.locator('#activity, body').first().innerText();
    return Number(text.match(/(\d+)\s+events\b/)[1]);
  }
}
