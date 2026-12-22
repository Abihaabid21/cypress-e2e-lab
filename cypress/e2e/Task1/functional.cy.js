describe('Task 1 - UI Functional Test Suite (SauceDemo)', () => {
  const url = 'https://www.saucedemo.com/';

  // Login Test 1: Valid credentials
  it('Login Test 1: logs in with valid credentials and lands on inventory page', () => {
    cy.visit(url);
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
  });

  // Login Test 2: Incorrect password
  it('Login Test 2: shows error message for incorrect password', () => {
    cy.visit(url);
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('wrong_password');
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should(
      'contain.text',
      'Username and password do not match'
    );
  });

  // Login Test 3: Empty fields
  it('Login Test 3: shows validation error when both fields are empty', () => {
    cy.visit(url);
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should(
      'contain.text',
      'Username is required'
    );
  });

  // Navigation Test 1: Click menu link
  it('Navigation Test 1: opens shopping cart page from header icon', () => {
    cy.visit(url);
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');
    cy.get('.title').should('have.text', 'Your Cart');
  });

  // Navigation Test 2: Visit 2 different pages in sequence
  it('Navigation Test 2: navigates from inventory to product details and cart', () => {
    cy.visit(url);
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.get('.title').should('have.text', 'Products');

    cy.get('.inventory_item_name').first().click();
    cy.url().should('include', '/inventory-item.html');
    cy.get('.inventory_details_name').should('be.visible');

    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');
    cy.get('.title').should('have.text', 'Your Cart');
  });

  // Form Test 1: Fill out checkout form and assert confirmation
  it('Form Test 1: completes checkout form and sees order confirmation', () => {
    cy.visit(url);
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('.shopping_cart_link').click();
    cy.get('[data-test="checkout"]').click();

    cy.get('[data-test="firstName"]').type('Ali');
    cy.get('[data-test="lastName"]').type('Khan');
    cy.get('[data-test="postalCode"]').type('54000');
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="finish"]').click();

    cy.get('.complete-header').should('have.text', 'Thank you for your order!');
  });
});