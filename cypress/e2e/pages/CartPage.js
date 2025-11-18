class CartPage {
  // Selectors
  inventoryItem = ".inventory_item";
  addToCartButton = "button";
  cartLink = ".shopping_cart_link";
  cartItem = ".cart_item";
  productName = ".inventory_item_name";

  // Methods
  addFirstProductToCart() {
    cy.get(this.inventoryItem).first().within(() => {
      cy.get(this.addToCartButton).click();
    });
  }

  openCart() {
    cy.get(this.cartLink).click();
  }

  verifyCartPage() {
    cy.url().should("include", "/cart.html");
  }

  verifyCartHasProduct() {
    cy.get(this.cartItem).should("have.length", 1);
  }

  logProductDetails() {
    cy.get(this.productName)
      .first()
      .then(($name) => {
        const productName = $name.text();
        expect(productName).to.not.be.empty;
        cy.log("Product in cart:", productName);
      });
  }
}

export default new CartPage();
