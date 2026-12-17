Feature: Footer Links
  As a visitor to DF Capital Connect
  I want the footer links to point to the right places
  So that I can find help and legal information

  # Links are checked by their target and that they open in a new window.
  # Update the expected URLs here if the website domain changes.

  Scenario Outline: Footer link "<link>" on the sign in page
    Given the user is on the sign in page
    Then the footer link "<link>" points to "<url>"
    And the footer link "<link>" opens in a new window

    Examples:
      | link                                                                           | url                                                 |
      | FAQs (opens in a new window)                                                   | https://www.dfcapital.co.uk/help/                   |
      | Customer security tips (opens in a new window)                                 | https://www.dfcapital.co.uk/customer-security-tips/ |
      | Privacy Notice new (opens in a new window)                                     | https://www.dfcapital.co.uk/privacy-policy/         |
      | Cookie Policy (opens in a new window)                                          | https://www.dfcapital.co.uk/cookie-policy/          |
      | Complaints (opens in a new window)                                             | https://www.dfcapital.co.uk/complaints/             |
      | Website Terms of Use (opens in a new window)                                   | https://www.dfcapital.co.uk/terms-of-use/           |
      | Contact us now (opens in a new window)                                         | https://www.dfcapital.co.uk/contact-us/             |
      | FSCS Protected Financial Services Compensation Scheme (opens in a new window) | https://www.dfcapital.co.uk/savings/fscs/           |

  Scenario: Footer contact details on the sign in page
    Given the user is on the sign in page
    Then the footer link "savings@dfcapital.bank" points to "mailto:savings@dfcapital.bank"
    And the footer link "0330 094 0162" points to "tel:03300940162"
    And the footer shows the DF Capital logo and regulatory text

  # The .co.uk links redirect to the new dfcapital.bank website.
  Scenario: Clicking a footer link opens the page in a new window
    Given the user is on the sign in page
    When the user clicks the footer link "FAQs (opens in a new window)"
    Then a new window opens on "https://www.dfcapital.bank/help/"

  Scenario: Footer links are shown when signed in
    Given the user is logged in
    Then the footer link "FAQs (opens in a new window)" points to "https://www.dfcapital.co.uk/help/"
    And the footer link "Complaints (opens in a new window)" points to "https://www.dfcapital.co.uk/complaints/"
    And the footer link "Savings Terms and Conditions (downloads a PDF)" points to "https://www.dfcapital.co.uk/savingstermsandconditions.pdf"
    And the footer shows the DF Capital logo and regulatory text
