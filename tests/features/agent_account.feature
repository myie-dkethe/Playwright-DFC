@agent
Feature: Agent Portal - Your Account and Messaging
  As a DF Capital agent
  I want to see my own account details and the customer messages queue
  So that I can work on customer conversations

  # Read-only. The Edit details and Change password dialogs are only opened and cancelled.

  Background:
    Given the agent is logged in to the agent portal

  Scenario: Your account shows the agent's details
    When the agent opens "Your account"
    Then the agent account shows the username, email, last login and status

  Scenario: Your account activity
    When the agent opens "Your account"
    Then the agent account activity lists events with a total count

  Scenario: Your account permissions
    When the agent opens "Your account"
    And the agent opens the "Permissions" tab on their account
    Then the agent permissions include "System Administration", "Customer Support" and "Customer Messaging"

  Scenario: Edit details dialog is pre-filled and can be cancelled
    When the agent opens "Your account"
    And the agent opens edit details
    Then the edit details dialog shows the agent's username and email
    When the agent cancels edit details
    Then the edit details dialog is closed

  Scenario: Change password dialog can be cancelled
    When the agent opens "Your account"
    And the agent opens change password
    Then the change password dialog asks for the current, new and confirm passwords
    When the agent cancels change password
    Then the change password dialog is closed

  Scenario: Messaging - My messages and All messages
    When the agent opens "Messaging"
    Then the "My messages" and "All messages" tabs are displayed
    When the agent opens the All messages tab
    Then customer conversations are listed with reference, subject, account and date

  Scenario: Home page shows the agent's messages section
    Then the agent portal home page is displayed
    And the home page messages section is displayed
