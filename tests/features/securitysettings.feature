Feature: Security Settings
  As a signed-in customer
  I want to see and update my username, password and passcode
  So that I can keep my sign-in details secure

  # Read-only coverage. No scenario clicks "Save changes": a successful save would
  # change the shared test user's credentials and break every other test.
  # Validation scenarios need a dedicated, disposable test user - see the report.

  Background:
    Given the user is logged in
    And the user opens security settings from My Services

  Scenario: Security settings screen shows the current username and the rules
    Then the current username is displayed
    And the username, password and passcode rules are displayed
    And the new username, password and passcode fields are empty

  Scenario: Password and passcode fields are masked
    Then the new password and passcode fields are masked

  Scenario: Cancel returns to My Services without changes
    When the user enters "NewUser1234" as the new username
    And the user cancels security settings
    Then the "My services" page heading is displayed
