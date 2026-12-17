Feature: Nominated Account
  As a signed-in customer
  I want to see the external account my savings are paid to and from
  So that I can check it and ask for changes

  # The change request is not sent: the scenario stops on the prefilled secure message.

  Background:
    Given the user is logged in

  Scenario: Nominated account details for a withdrawal account
    When the user opens nominated accounts from Move Money
    And the user selects the first withdrawal account
    Then the nominated account holder name, account number and sort code are displayed

  Scenario: Change details opens a prefilled secure message
    When the user opens nominated accounts from Move Money
    And the user selects the first withdrawal account
    And the user clicks change details on the nominated account
    Then a secure message with subject "Change Nominated account" is displayed

  # Fails in QA (2026-11-09): "Back to accounts" goes to the Move money page, not Accounts.
  @known-defect
  Scenario: Back to accounts from the nominated account
    When the user opens nominated accounts from Move Money
    And the user selects the first withdrawal account
    And the user clicks back to accounts on the nominated account
    Then the accounts list screen is displayed

  # ---------- Negative scenarios ----------

  Scenario: No details are shown until a withdrawal account is selected
    When the user opens nominated accounts from Move Money
    Then no nominated account details are displayed
