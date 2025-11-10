import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../e2e/pages/LoginPage";

const loginPage = new LoginPage();

Given("I open the e-commerce website", () => {
  cy.visit("/");
});

When("I enter valid username and password", () => {
  loginPage.enterUsername("standard_user");
  loginPage.enterPassword("secret_sauce");
});

When("I click on the login button", () => {
  loginPage.clickLogin();
});

Then("I should be redirected to the dashboard", () => {
  cy.url().should("include", "/inventory.html");
});