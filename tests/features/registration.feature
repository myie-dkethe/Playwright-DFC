Feature: Registration
  As a DF Capital customer without an online account
  I want to register for online banking
  So that I can manage my savings online

  # Negative coverage only: no scenario completes a real registration.
  # Personal details that don't match any customer are used throughout.

  Background:
    Given the user is on the "registration" page

  Scenario: Registration page is displayed correctly
    Then the "registration" page shows 3 steps
    And the registration important notice about the security code is displayed
    And the personal details fields are displayed

  Scenario: Continue without completing the mandatory fields
    When the user clicks continue on the personal details step
    Then the "first name" error "Please enter your first name" is displayed
    And the "last name" error "Please enter your last name" is displayed
    And the "date of birth" error "Please enter a date." is displayed
    And the "postcode" error "Please enter your home postcode" is displayed

  Scenario Outline: Invalid personal details - <case>
    When the user enters personal details with "<field>" set to "<value>"
    And the user clicks continue on the personal details step
    Then the "<field>" error "<error>" is displayed
    And the user remains on the personal details step

    Examples:
      | case                      | field         | value      | error                                        |
      | first name with numbers   | first name    | J0hn       | Please enter a valid first name              |
      | first name with symbols   | first name    | John!      | Please enter a valid first name              |
      | last name with symbols    | last name     | Sm1th@     | Please enter a valid last name               |
      | month out of range        | date of birth | 01/13/1980 | Please enter a valid date                    |
      | future date of birth      | date of birth | 01/01/2099 | Your date of birth cannot be a future date.  |
      | postcode too short        | postcode      | ZZ         | Please enter a valid home postcode           |

  # Fails in QA (2026-11-09): 32/01/1980 is accepted and the user moves on to the account details step.
  @known-defect
  Scenario: Invalid personal details - day out of range
    When the user enters personal details with "date of birth" set to "32/01/1980"
    And the user clicks continue on the personal details step
    Then the "date of birth" error "Please enter a valid date" is displayed
    And the user remains on the personal details step

  Scenario: Personal details that don't match a customer still move to the account details step
    When the user enters personal details that do not match a customer
    And the user clicks continue on the personal details step
    Then the account details step is displayed

  Scenario: Continue without a nominated account number
    When the user enters personal details that do not match a customer
    And the user clicks continue on the personal details step
    And the user clicks continue on the account details step
    Then the "account number" error "Please enter your nominated bank account number" is displayed

  Scenario: Invalid nominated account number
    When the user enters personal details that do not match a customer
    And the user clicks continue on the personal details step
    And the user enters the nominated account number "12ab"
    And the user clicks continue on the account details step
    Then the "account number" error "Please enter a valid nominated bank account number" is displayed

  Scenario: Details that don't match our records
    When the user enters personal details that do not match a customer
    And the user clicks continue on the personal details step
    And the user enters the nominated account number "12345678"
    And the user clicks continue on the account details step
    Then the "details do not match our records" message is displayed

  Scenario: Cancel on the personal details step returns to sign in
    When the user clicks cancel on the personal details step
    Then the sign in page is displayed
