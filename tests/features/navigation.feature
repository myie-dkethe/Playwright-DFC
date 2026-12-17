Feature: Navigation and Sign Out
  As a signed-in customer
  I want to move around Connect and sign out safely
  So that my account stays secure

  Scenario: Header shows the customer name and sign out
    Given the user is logged in
    Then the header greets the customer by name
    And the sign out button is displayed

  Scenario Outline: Main menu - <item>
    Given the user is logged in
    When the user clicks the "<item>" menu item
    Then the "<heading>" page heading is displayed

    Examples:
      | item        | heading                        |
      | My Accounts | Accounts                       |
      | My Services | My services                    |
      | My Messages | Messages                       |
      | Move Money  | Move money                     |
      | Apply       | Apply for a new online product |

  Scenario: Help menu item opens the help site in a new window
    Given the user is logged in
    Then the Help menu item points to "https://www.dfcapital.co.uk/help/" and opens in a new window

  Scenario: Sign out
    Given the user is logged in
    When the user signs out
    Then the signed out screen is displayed

  # ---------- Negative scenarios ----------

  Scenario: Signed-out user cannot go back into their accounts
    Given the user is logged in
    When the user signs out
    And the user opens the accounts page directly
    Then the user is not shown any account details
