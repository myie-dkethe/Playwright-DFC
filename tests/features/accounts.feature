Feature: Accounts
  As a signed-in customer
  I want to see my accounts, balances and transactions
  So that I know where my savings stand

  Background:
    Given the user is logged in
    And the accounts list screen is displayed

  Scenario: Active accounts are shown by default
    Then the active accounts filter is selected
    And the balance notice is displayed
    And at least one account is listed with its account number

  Scenario: View closed accounts and switch back
    When the user views closed accounts
    Then the closed accounts filter is selected
    And at least one account is listed with its account number
    When the user views active accounts
    Then the active accounts filter is selected

  Scenario: Account details summary
    When the user opens the first account's details
    Then the account summary shows the balance, AER, interest paid, next interest date and notice period

  Scenario: Transactions are listed newest first and can be reversed
    When the user opens the first account's details
    And the user opens the transactions tab
    Then the transactions are sorted newest first
    And the transaction actions are displayed
    When the user reverses the transaction sort order
    Then the transactions are sorted oldest first

  Scenario: Filter transactions by a date range
    When the user opens the first account's details
    And the user opens the transactions tab
    And the user filters transactions from 3 months ago to today
    Then only transactions within the date range are listed

  Scenario: Transaction rows show the amount in/out and balance
    When the user opens the first account's details
    And the user opens the transactions tab
    Then each transaction shows a date, description, amount in/out and balance

  Scenario: Download transactions as a PDF statement
    When the user opens the first account's details
    And the user opens the transactions tab
    And the user downloads the statement
    Then a PDF statement for the account is downloaded

  Scenario: Download a PDF statement for a date range
    When the user opens the first account's details
    And the user opens the transactions tab
    And the user filters transactions from 3 months ago to today
    And the user downloads the statement
    Then a PDF statement for the account is downloaded
    And the statement file name covers the selected date range

  Scenario: Export transactions as CSV
    When the user opens the first account's details
    And the user opens the transactions tab
    And the user exports the transactions
    Then a CSV file of the transactions is downloaded
    And the CSV contains the same transactions as the screen

  Scenario: Export transactions as CSV for a date range
    When the user opens the first account's details
    And the user opens the transactions tab
    And the user filters transactions from 3 months ago to today
    And the user exports the transactions
    Then a CSV file of the transactions is downloaded
    And the CSV covers the selected date range
    And the CSV contains the same transactions as the screen

  Scenario: Print transactions opens the browser print dialog
    When the user opens the first account's details
    And the user opens the transactions tab
    And the user prints the transactions
    Then the browser print dialog is opened

  Scenario Outline: Account options - <option>
    When the user opens the first account's details
    And the user chooses the account option "<option>"
    Then the "<screen>" screen is displayed

    Examples:
      | option                 | screen                 |
      | View nominated account | Your nominated account |
      | Send secure message    | Send a new message     |
      | Notice to withdraw     | Notice to withdraw     |

  # ---------- Negative scenarios ----------

  Scenario: Transaction date range with no dates
    When the user opens the first account's details
    And the user opens the transactions tab
    And the user clears the transaction date range and updates
    Then the transaction start date error "Please enter a date." is displayed
    And the transaction end date error "Please enter a date." is displayed

  Scenario: Transaction start date after the end date
    When the user opens the first account's details
    And the user opens the transactions tab
    And the user filters transactions from today to 3 months ago
    Then the transaction start date error "Start date must be less than or equal to the end date" is displayed
    And the transaction end date error "End date must be greater than or equal to the start date." is displayed

  Scenario: Transaction end date in the future
    When the user opens the first account's details
    And the user opens the transactions tab
    And the user filters transactions from 1 months ago to 1 months ahead
    Then the transaction end date error "End date cannot be a future date." is displayed
