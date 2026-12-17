Feature: Account Details
  As a signed-in customer
  I want to reach every service for an account from its details page
  So that I can manage that account in one place

  # Nothing is submitted, sent or confirmed from these scenarios.

  Background:
    Given the user is logged in
    And the user opens the first active account's details from the accounts list

  Scenario: Account details show the same account and balance as the accounts list
    Then the account details show the account name, number and balance from the accounts list
    And the Summary tab is selected

  Scenario: Switch between the Summary and Transactions tabs
    When the user opens the transactions tab
    Then the Transactions tab is selected
    When the user opens the summary tab
    Then the Summary tab is selected

  # ---------- Matured account banner ----------

  Scenario: Matured account banner opens maturity options for the same account
    Then the matured account banner is displayed
    When the user clicks view maturity options on the account details
    Then the maturity options screen is displayed
    And the maturity options are for the same account

  # ---------- Account options ----------

  Scenario: Account options list for an active account
    Then the account options are
      | Please select          |
      | View nominated account |
      | Send secure message    |
      | Notice to withdraw     |
    And "Please select" is the selected account option

  Scenario: View nominated account from account options
    When the user chooses the account option "View nominated account"
    Then the "Your nominated account" screen is displayed
    And the nominated account screen has the same account selected
    And the nominated account holder name, account number and sort code are displayed

  Scenario: Change nominated account details from account options
    When the user chooses the account option "View nominated account"
    And the user clicks change details on the nominated account
    Then a secure message with subject "Change Nominated account" is displayed

  Scenario: Send secure message from account options
    When the user chooses the account option "Send secure message"
    Then the "Send a new message" screen is displayed
    And the secure message related account is the same account
    And no secure message subject is selected

  Scenario: Return to messages from a secure message opened from account options
    When the user chooses the account option "Send secure message"
    And the user clicks return to messages on the new message form
    Then messages screen should be displayed

  Scenario: Notice to withdraw from account options
    When the user chooses the account option "Notice to withdraw"
    Then the "Notice to withdraw" screen is displayed
    And the notice to withdraw screen has the same account selected

  Scenario: Create a new notice from account options
    When the user chooses the account option "Notice to withdraw"
    And the user clicks create a new notice
    Then the withdrawal details are for the same account

  # ---------- Accounts sidebar ----------

  Scenario: Sidebar lists every account and marks the one being viewed
    Then the sidebar lists the account being viewed with its balance
    And the sidebar lists the other accounts with their balances

  Scenario: Open another account from the sidebar
    When the user opens another account from the sidebar
    Then the account details are shown for that account
    And the sidebar marks that account as the one being viewed

  # ---------- Closed accounts ----------

  Scenario: Closed account details
    When the user opens the first closed account's details
    Then the account balance is "£0.00"
    And the matured account banner is not displayed
    And the account options are
      | Please select          |
      | View nominated account |
      | Send secure message    |

  Scenario: Closed account transaction history
    When the user opens the first closed account's details
    And the user opens the transactions tab
    Then the transactions are sorted newest first

  # ---------- Negative scenarios ----------

  Scenario: Notice to withdraw is not offered for a closed account
    When the user opens the first closed account's details
    Then the account option "Notice to withdraw" is not available

  Scenario: Choosing "Please select" in account options does not navigate
    When the user chooses the account option "Please select"
    Then the user stays on the account details
