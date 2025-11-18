// import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

// When("the user adds a product to the cart", () => {
//   cy.get(".inventory_item").first().within(() => {
//     cy.get("button").click(); // click "Add to cart"
//   });
// });

// Then("the cart should contain the correct product details", () => {
//   cy.get(".shopping_cart_link").click();
//   cy.url().should("include", "/cart.html");

//   cy.get(".cart_item").should("have.length", 1);

//   cy.get(".inventory_item_name").first().then(($name) => {
//     const productName = $name.text();
//     expect(productName).to.not.be.empty;
//     cy.log("Product in cart:", productName);
//   });
// });


import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import CartPage from "../../e2e/pages/CartPage";

When("the user adds a product to the cart", () => {
  CartPage.addFirstProductToCart();
});

Then("the cart should contain the correct product details", () => {
  CartPage.openCart();
  CartPage.verifyCartPage();
  CartPage.verifyCartHasProduct();
  CartPage.logProductDetails();
});
