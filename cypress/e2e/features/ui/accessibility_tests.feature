@ui
Feature: Verify various accessibility tests

  Scenario: Successful login with valid credentials
    Given I open the e-commerce website
    When I enter valid username and password
    And I click on the login button
    Then I should be redirected to the dashboard
    Then I check for accessibility violations
