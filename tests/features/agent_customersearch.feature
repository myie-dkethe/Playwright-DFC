@agent
Feature: Agent Portal - Customer Search and Details
  As a DF Capital agent
  I want to find a customer by client ID and review their activity
  So that I can support them

  # Read-only. The customer's Active/Blocked status link is never clicked (it blocks the customer),
  # and no messages are sent. Client ID 297331334 is a QA customer (account 50520547).

  Background:
    Given the agent is logged in to the agent portal

  Scenario: Find a customer by client ID
    When the agent searches for customer "297331334"
    Then the customer details page is displayed
    And the customer's status, postcode, phone number and email are displayed

  Scenario: Customer activity is listed with an event count
    When the agent searches for customer "297331334"
    Then the customer activity tab lists events
    And the event count matches the events shown or the page size

  Scenario: Filter customer activity by keyword
    When the agent searches for customer "297331334"
    And the agent filters customer activity by "Sent message"
    Then every customer event shown contains "Sent message"
    When the agent resets the customer activity filter
    Then the customer event count is back to the unfiltered total

  # Fails in QA (2026-11-10): page 2 is marked active but the same 25 events are still shown.
  @known-defect
  Scenario: Page through customer activity
    When the agent searches for customer "297331334"
    And the agent goes to the next page of customer activity
    Then a different page of customer events is shown

  Scenario: Customer devices tab
    When the agent searches for customer "297331334"
    And the agent opens the customer "Devices" tab
    Then the customer devices are listed or "There are no devices registered" is shown

  Scenario: Customer messages tab
    When the agent searches for customer "297331334"
    And the agent opens the customer "Messages" tab
    Then the customer's conversations are listed with reference, subject and account
    And the send new message button is available

  # ---------- Negative scenarios ----------

  Scenario: Search without a client ID
    When the agent searches for customer ""
    Then the agent portal message "Please enter a client ID" is displayed
    And the agent portal home page is displayed

  Scenario Outline: Search for a client ID that can't be found - <case>
    When the agent searches for customer "<client id>"
    Then the agent portal message "An error occured searching for the customer" is displayed
    And the agent portal home page is displayed

    Examples:
      | case        | client id |
      | unknown ID  | 999999999 |
      | letters     | abc       |

  Scenario: Keyword filter with no matches
    When the agent searches for customer "297331334"
    And the agent filters customer activity by "zzzz-no-such-event"
    Then no customer events are shown
