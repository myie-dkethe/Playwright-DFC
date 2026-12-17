@agent
Feature: Agent Portal - Login and Logout
  As a DF Capital agent
  I want to sign in to and out of the agent portal securely
  So that only authorised staff can see customer data

  # Uses AGENT_URL, AGENT_USERNAME and AGENT_PASSWORD from env/.env.<ENV>.
  # Negative scenarios only use a username that doesn't exist, so the real agent can't be locked out.

  Scenario: Agent signs in
    Given the agent is on the agent portal login page
    When the agent signs in with valid credentials
    Then the agent portal home page is displayed
    And the agent is shown as logged in

  Scenario: Agent logs out
    Given the agent is logged in to the agent portal
    When the agent logs out
    Then the agent login page shows "You have logged out successfully"

  Scenario: Show password reveals the typed password
    Given the agent is on the agent portal login page
    When the agent types "Secret123!" in the password field
    And the agent clicks show password
    Then the password field shows the typed password

  Scenario: Switch to Manager link points to the manager environment
    Given the agent is logged in to the agent portal
    When the agent opens the user menu
    Then the switch to manager link points to "https://manager.qa-dfcapital.com"

  # ---------- Negative scenarios ----------

  Scenario: Sign in without a username or password
    Given the agent is on the agent portal login page
    When the agent signs in with username "" and password ""
    Then the agent login error "The username field is required." is displayed
    And the agent login error "The Password field is required." is displayed

  Scenario: Sign in with an unknown username
    Given the agent is on the agent portal login page
    When the agent signs in with username "nosuchagent9999" and password "WrongPass1!"
    Then the agent portal message "Username/Password combination not found" is displayed
    And the agent login page is displayed

  Scenario: Logged-out agent cannot open the portal
    Given the agent is logged in to the agent portal
    When the agent logs out
    And the agent opens the agent portal home page directly
    Then the agent login page is displayed
