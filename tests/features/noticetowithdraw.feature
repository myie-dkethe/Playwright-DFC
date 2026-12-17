Feature: Notice to Withdraw
  As a customer with a notice account
  I want to give notice to withdraw funds
  So that money is paid to my nominated account

  # These scenarios never confirm a notice to withdraw.
  # Each one stops on the review screen, checks the Confirm button is shown, then cancels.

  Background:
    Given the user is on the notice to withdraw screen

  Scenario: Notice to withdraw summary screen is displayed correctly
    Then the notice to withdraw summary screen is displayed
    And the notice account is selected

  Scenario: Withdrawal details screen is displayed correctly
    When the user clicks create a new notice
    Then the withdrawal details screen shows the account balance, notice period and nominated account
    And the withdrawal reason options are displayed
      | Property            |
      | Accidents/Emergency |
      | Bills/Expenses      |
      | Leisure             |
      | Interest            |
      | Other               |

  Scenario Outline: Create a notice to withdraw for a partial amount - <reason>
    When the user clicks create a new notice
    And the user selects the withdrawal reason "<reason>"
    And the user enters a withdrawal amount of "1000"
    And the user clicks continue on notice to withdraw
    Then the notice review screen shows the amount "£1,000.00" paid to the nominated account
    And the notice to withdraw is not confirmed
    When the user cancels the notice on the review screen
    Then the withdrawal details screen is displayed

    Examples:
      | reason              |
      | Property            |
      | Accidents/Emergency |
      | Bills/Expenses      |
      | Leisure             |
      | Interest            |
      | Other               |

  Scenario: Create a notice to withdraw the full balance and close the account
    When the user clicks create a new notice
    And the user ticks close the account
    Then the withdrawal amount field is disabled
    When the user selects the withdrawal reason "Other"
    And the user clicks continue on notice to withdraw
    Then the notice review screen shows the amount "Full balance including any accrued interest" paid to the nominated account
    And the notice review screen shows the account will be closed
    And the notice to withdraw is not confirmed

  Scenario: Cancel on the withdrawal details screen
    When the user clicks create a new notice
    And the user clicks cancel on notice to withdraw
    Then the notice to withdraw summary screen is displayed

  Scenario: Update withdrawals opens a secure message
    When the user clicks update withdrawals
    Then a secure message with subject "Withdrawal/Closure requests" is displayed

  Scenario: Back to accounts from notice to withdraw
    When the user clicks back to accounts on notice to withdraw
    Then the accounts list screen is displayed

  # ---------- Negative scenarios ----------

  Scenario: Continue without a reason or amount
    When the user clicks create a new notice
    And the user clicks continue on notice to withdraw
    Then the withdrawal reason error "Please select a reason" is displayed
    And the withdrawal amount error "Please enter an amount" is displayed

  Scenario: Close account without a reason
    When the user clicks create a new notice
    And the user ticks close the account
    And the user clicks continue on notice to withdraw
    Then the withdrawal reason error "Please select a reason" is displayed

  Scenario Outline: Withdrawal amount validation - <case>
    When the user clicks create a new notice
    And the user selects the withdrawal reason "Property"
    And the user enters a withdrawal amount of "<amount>"
    And the user clicks continue on notice to withdraw
    Then the withdrawal amount error "<error>" is displayed
    And the withdrawal details screen is displayed

    Examples:
      | case                  | amount       | error                                                        |
      | zero amount           | 0            | Please enter a minimum amount of £1000                       |
      | below the minimum     | 999.99       | Please enter a minimum amount of £1000                       |
      | more than the balance | OVER_BALANCE | Please enter an amount less than or equal to your full balance |
