Feature: Maturity Options
  As a customer with a matured fixed rate deposit
  I want to choose what happens to my funds
  So that I can reinvest or withdraw them

  # These scenarios never submit a maturity option request.
  # Each one stops on the review screen, checks the Submit button is shown, then cancels.

  Background:
    Given the user is on the maturity options screen

  Scenario: Maturity options screen is displayed correctly
    Then the maturity options screen shows the account number and available balance
    And all three maturity options are displayed
    And the partial balance amount field is disabled

  Scenario: Option 1 - Transfer the full balance into a new account
    When the user selects the maturity option "new account"
    And the user clicks continue on maturity options
    Then the "Transfer all funds into a new account" product list is displayed
    When the user selects the first product
    Then the maturity review screen shows the selected product with amount "Full balance"
    And the maturity option request is not submitted
    When the user cancels the maturity option request
    Then the maturity options screen is displayed

  Scenario: Option 2 - Withdraw the entire balance to the nominated account
    When the user selects the maturity option "entire balance"
    And the user clicks continue on maturity options
    Then the maturity review screen shows the nominated account with amount "Full Balance"
    And the maturity option request is not submitted
    When the user cancels the maturity option request
    Then the maturity options screen is displayed

  Scenario: Option 3 - Withdraw a partial balance and reinvest the remaining funds
    When the user selects the maturity option "partial balance"
    And the user enters a maturity amount of "100"
    And the user clicks continue on maturity options
    Then the "Transfer remaining funds into a new account" product list is displayed
    When the user selects the first product
    Then the maturity review screen is displayed
    And the maturity option request is not submitted
    When the user cancels the maturity option request
    Then the maturity options screen is displayed

  Scenario: Back to options from the product list
    When the user selects the maturity option "new account"
    And the user clicks continue on maturity options
    And the user clicks back to options
    Then the maturity options screen is displayed

  Scenario: Cancel on the maturity options screen returns to accounts
    When the user clicks cancel on maturity options
    Then the accounts list screen is displayed

  # ---------- Negative scenarios ----------

  Scenario: Continue without selecting a maturity option
    When the user clicks continue on maturity options
    Then the maturity option error "Please confirm your option" is displayed
    And the user remains on the maturity options screen

  Scenario Outline: Partial balance amount validation - <case>
    When the user selects the maturity option "partial balance"
    And the user enters a maturity amount of "<amount>"
    And the user clicks continue on maturity options
    Then the maturity amount error "<error>" is displayed
    And the user remains on the maturity options screen

    Examples:
      | case                  | amount       | error                                                                                 |
      | no amount             |              | Please enter an amount                                                                |
      | zero amount           | 0            | Please enter an amount                                                                |
      | more than the balance | OVER_BALANCE | Please enter an amount less than your full balance                                    |
      | equal to the balance  | FULL_BALANCE | Please select the second option to transfer your full balance into your nominated account |

  Scenario: Partial balance amount does not accept letters
    When the user selects the maturity option "partial balance"
    And the user enters a maturity amount of "abc"
    Then the maturity amount field does not contain "abc"

  Scenario: Amount field is only enabled for the partial balance option
    When the user selects the maturity option "new account"
    Then the partial balance amount field is disabled
    When the user selects the maturity option "entire balance"
    Then the partial balance amount field is disabled
    When the user selects the maturity option "partial balance"
    Then the partial balance amount field is enabled
