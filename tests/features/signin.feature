Feature: Login 

  Scenario: User can sign in
    Given I open the homepage
    When I sign in as "user1"
    And I enter pin for "user1"
    Then accounts home screen should be displayed

  # ---------- Negative scenarios ----------
  # Only a username that doesn't exist is used, so no real account can be locked out.

  Scenario: Continue without a username or password
    Given the user is on the sign in page
    When the user signs in with username "" and password ""
    Then the sign in error "Please enter a username" is displayed for "username"
    And the sign in error "Please enter a password" is displayed for "password"

  Scenario: Continue without a password
    Given the user is on the sign in page
    When the user signs in with username "Nosuchuser9999" and password ""
    Then the sign in error "Please enter a password" is displayed for "password"

  Scenario: Username in an invalid format
    Given the user is on the sign in page
    When the user signs in with username "no_such_user!" and password "WrongPass1!"
    Then the sign in error "Please enter a valid username" is displayed for "username"

  Scenario: Unknown username and password combination
    Given the user is on the sign in page
    When the user signs in with username "Nosuchuser9999" and password "WrongPass1!"
    Then the message "Unknown Username/Password combination." is displayed
    And the sign in page is displayed

  Scenario: Cancel on the sign in page goes to the DF Capital savings website
    Given the user is on the sign in page
    When the user clicks cancel on the sign in page
    Then the DF Capital savings website is displayed
