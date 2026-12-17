@agent
Feature: Agent Portal - Agents and Admins
  As a DF Capital system administrator
  I want to find and review agents
  So that I can manage who has access

  # Read-only. The New Agent form is only submitted empty (to check validation), so no agent is ever created.

  Background:
    Given the agent is logged in to the agent portal

  Scenario: Agents list shows the total and each agent's details
    When the agent opens "Agents / Admins"
    Then the agents list shows the total number of agents
    And each listed agent shows a username, date added, permissions and status

  Scenario: Filter agents by username
    When the agent opens "Agents / Admins"
    And the agent filters agents by "testagent"
    Then only agents matching "testagent" are listed

  Scenario: Search for an agent from the home page
    When the agent searches for agent "testagent"
    Then only agents matching "testagent" are listed

  Scenario: Export agents to CSV
    When the agent opens "Agents / Admins"
    And the agent exports the agents to CSV
    Then a CSV file of agents is downloaded

  Scenario: New Agent form fields
    When the agent opens "Agents / Admins"
    And the agent opens the New Agent form
    Then the New Agent form shows username, first name, last name, email, password and confirm password

  Scenario: Cancel the New Agent form
    When the agent opens "Agents / Admins"
    And the agent opens the New Agent form
    And the agent cancels the New Agent form
    Then the New Agent form is closed
    And the total number of agents is unchanged

  # ---------- Negative scenarios ----------

  Scenario: New Agent form with no details
    When the agent opens "Agents / Admins"
    And the agent opens the New Agent form
    And the agent continues the New Agent form without entering any details
    Then the New Agent form shows "This field is required" for all 6 fields
    And the New Agent form is still open

  Scenario: Filter agents with no matches
    When the agent opens "Agents / Admins"
    And the agent filters agents by "nosuchagent_zz"
    Then no agents are listed
