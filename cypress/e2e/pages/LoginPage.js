// class LoginPage {
//     enterUsername(username) {
//       cy.get("#user-name").type(username);
//     }
  
//     enterPassword(password) {
//       cy.get("#password").type(password);
//     }
  
//     clickLogin() {
//       cy.get("#login-button").click();
//     }
//   }
  
//   export default LoginPage;  

class LoginPage {
  enterUsername(username) {
    cy.get("#user-name").clear().type(username);
  }

  enterPassword(password) {
    cy.get("#password").clear().type(password);
  }

  clickLogin() {
    cy.get("#login-button").click();
  }

  verifyLoginSuccess() {
    cy.url().should("include", "/inventory.html");
  }

  verifyLoginFailure() {
    cy.get(".error-message-container").should("be.visible");
  }

  open() {
    cy.visit("https://www.saucedemo.com/");
  }
}

export default LoginPage;
