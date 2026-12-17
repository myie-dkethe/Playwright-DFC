Feature: Forgotten Credentials
  As a customer who cannot sign in
  I want to recover my username or reset my password and passcode
  So that I can access my account again

  # Negative coverage only: no scenario completes a real recovery or reset.

  Scenario Outline: <journey> page is displayed from the sign in page
    Given the user is on the "<journey>" page
    Then the "<journey>" page shows <steps> steps
    And the personal details fields are displayed

    Examples:
      | journey            | steps |
      | forgotten username | 2     |
      | forgotten password | 3     |

  Scenario Outline: <journey> - continue without completing the mandatory fields
    Given the user is on the "<journey>" page
    When the user clicks continue on the personal details step
    Then the "first name" error "Please enter your first name" is displayed
    And the "last name" error "Please enter your last name" is displayed
    And the "date of birth" error "Please enter a date." is displayed
    And the "postcode" error "Please enter your home postcode" is displayed

    Examples:
      | journey            |
      | forgotten username |
      | forgotten password |

  Scenario Outline: <journey> - invalid <field> "<value>"
    Given the user is on the "<journey>" page
    When the user enters personal details with "<field>" set to "<value>"
    And the user clicks continue on the personal details step
    Then the "<field>" error "<error>" is displayed
    And the user remains on the personal details step

    Examples:
      | journey            | field         | value      | error                                       |
      | forgotten username | first name    | J0hn!      | Please enter a valid first name             |
      | forgotten username | last name     | Sm1th@     | Please enter a valid last name              |
      | forgotten username | date of birth | 32/13/1890 | Please enter a valid date                   |
      | forgotten username | date of birth | 01/01/2099 | Your date of birth cannot be a future date. |
      | forgotten username | postcode      | ZZ         | Please enter a valid home postcode          |
      | forgotten password | first name    | J0hn!      | Please enter a valid first name             |
      | forgotten password | last name     | Sm1th@     | Please enter a valid last name              |
      | forgotten password | date of birth | 32/13/1890 | Please enter a valid date                   |
      | forgotten password | date of birth | 01/01/2099 | Your date of birth cannot be a future date. |
      | forgotten password | postcode      | ZZ         | Please enter a valid home postcode          |

  Scenario Outline: <journey> - account number validation
    Given the user is on the "<journey>" page
    When the user enters personal details that do not match a customer
    And the user clicks continue on the personal details step
    Then the account details step is displayed
    When the user clicks continue on the account details step
    Then the "account number" error "Please enter your nominated bank account number" is displayed
    When the user enters the nominated account number "12ab"
    And the user clicks continue on the account details step
    Then the "account number" error "Please enter a valid nominated bank account number" is displayed

    Examples:
      | journey            |
      | forgotten username |
      | forgotten password |

  Scenario Outline: <journey> - details that don't match our records
    Given the user is on the "<journey>" page
    When the user enters personal details that do not match a customer
    And the user clicks continue on the personal details step
    And the user enters the nominated account number "12345678"
    And the user clicks continue on the account details step
    Then the "details do not match our records" message is displayed

    Examples:
      | journey            |
      | forgotten username |
      | forgotten password |

  Scenario Outline: <journey> - cancel returns to sign in
    Given the user is on the "<journey>" page
    When the user clicks cancel on the personal details step
    Then the sign in page is displayed

    Examples:
      | journey            |
      | forgotten username |
      | forgotten password |
