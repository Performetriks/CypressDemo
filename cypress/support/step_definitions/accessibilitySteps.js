import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";

Then('I check for accessibility violations', () => {
  cy.runAxeCheck();
});
