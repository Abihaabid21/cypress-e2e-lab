describe('Task 2 - Assertions, Aliases & Custom Commands', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  // Assertion Practice 1: be.visible
  it('Assertion 1: login button should be visible', () => {
    cy.get('[data-test="login-button"]').should('be.visible');
  });

  // Assertion Practice 2: have.text
  it('Assertion 2: login logo should have exact text', () => {
    cy.get('.login_logo').should('have.text', 'Swag Labs');
  });

  // Assertion Practice 3: have.attr
  it('Assertion 3: username input should have placeholder attribute', () => {
    cy.get('[data-test="username"]').should('have.attr', 'placeholder', 'Username');
  });

  // Negative Assertion: not.exist
  it('Negative Assertion: error message should not exist before login attempt', () => {
    cy.get('[data-test="error"]').should('not.exist');
  });

  // Alias Practice: .as() and cy.get('@alias')
  it('Alias Practice: uses alias to interact with username and login button', () => {
    cy.get('[data-test="username"]').as('usernameField');
    cy.get('[data-test="login-button"]').as('loginBtn');

    cy.get('@usernameField').type('standard_user');
    cy.get('@usernameField').should('have.value', 'standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('@loginBtn').click();

    cy.url().should('include', '/inventory.html');
  });

  // Custom Command Practice: cy.login()
  it('Custom Command: logs in using reusable cy.login() command', () => {
    cy.login('standard_user', 'secret_sauce');
    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
  });
});