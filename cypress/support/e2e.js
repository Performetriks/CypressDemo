// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands';
//import 'cypress-studio-recorder';
import 'cypress-axe';

// ✅ Custom command to run full accessibility check WITHOUT failing the test
Cypress.Commands.add('runAxeCheck', () => {
  cy.injectAxe();

  cy.checkA11y(null, {
    runOnly: {
      type: 'tag',
      values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']
    }
  }, (violations) => {
    if (violations.length) {
      cy.log(`Accessibility Violations Found: ${violations.length}`);

      // Log each issue instead of failing test
      violations.forEach((v) => {
        cy.log(`\n Rule: ${v.id}`);
        cy.log(`   Description: ${v.description}`);
        cy.log(`   Impact: ${v.impact}`);
        cy.log(`   Help: ${v.helpUrl}`);
        cy.log(`   Element: ${v.nodes[0].target}`);
      });
    }
  }, { skipFailures: true });  
});



//What This Now Covers

// Color contrast
//Missing alt text for images
//Incorrect ARIA labels/roles
//Keyboard accessibility issues
//Form labels missing
//Buttons & links without names
//Improper heading structure
//WCAG 2.0 & 2.1 Level A & AA compliance
