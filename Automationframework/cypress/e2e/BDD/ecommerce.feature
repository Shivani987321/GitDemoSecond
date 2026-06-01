Feature:  End to End Ecommerce website


application regression


    Scenario: Ecommerce products delivery
    Given I open ECommerce Page
    When I add items to Cart
    And Validate the total prices
    Then select the country submit and verify ThankyouGiven
    
    
    
```
Feature: Login Functionality

  Scenario: Login with valid credentials
    Given User is on login page
    When User enters valid username and password
    And User clicks on login button
    Then User should navigate to home page

  Scenario: Login with invalid credentials
    Given User is on login page
    When User enters invalid username and password
    And User clicks on login button
    Then User should see error message

  Scenario Outline: Login with multiple credentials
    Given User is on login page
    When User enters "<username>" and "<password>"
    And User clicks on login button
    Then User should see "<result>"

    Examples:
      | username   | password   | result              |
      | admin      | admin123   | Home Page           |
      | testuser   | wrong123   | Invalid Credentials |
      | user123    | pass123    | Home Page           |
``

Feature: Login Functionality

  Scenario: Login with valid credentials
    Given User is on login page
    When User enters valid username and password
    And User clicks on login button
    Then User should navigate to home page

  Scenario: Login with invalid credentials
    Given User is on login page
    When User enters invalid username and password
    And User clicks on login button
    Then User should see error message

  Scenario Outline: Login with multiple credentials
    Given User is on login page
    When User enters "<username>" and "<password>"
    And User clicks on login button
    Then User should see "<result>"

    Examples:
      | username   | password   | result              |
      | admin      | admin123   | Home Page           |
      | testuser   | wrong123   | Invalid Credentials |
      | user123    | pass123    | Home Page           |
```
`
