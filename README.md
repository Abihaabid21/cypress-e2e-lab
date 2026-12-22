# Part B: Cypress E2E Testing (Task 1 & Task 2)

End-to-end UI tests for [SauceDemo](https://www.saucedemo.com/) using Cypress.

## Folder Structure
- `cypress/e2e/Task1/functional.cy.js` — Task 1 (3 login tests, 2 navigation tests, 1 checkout form test)
- `cypress/e2e/Task2/assertions-aliases-commands.cy.js` — Task 2 (`beforeEach`, `be.visible`, `have.text`, `have.attr`, `not.exist`, aliases, custom command)
- `cypress/support/commands.js` — Custom `cy.login(username, password)` command

## How to Run
- Install dependencies: `npm install`
- Run all tests (headless): `npx cypress run`
- Run only Task 1: `npx cypress run --spec "cypress/e2e/Task1/functional.cy.js"`
- Run only Task 2: `npx cypress run --spec "cypress/e2e/Task2/assertions-aliases-commands.cy.js"`
- Open interactive Cypress runner: `npx cypress open`

## Reflection (Difficulty & Solution)
One challenge while building the Task 2 suite was avoiding repeated login steps and `cy.visit()` calls across multiple tests while keeping the specs readable. Initially, copying the same username, password, and click selectors into every `it()` block made the file cluttered and harder to maintain if a selector changed. I solved this by moving the initial page visit into a `beforeEach()` hook and creating a reusable `cy.login(username, password)` custom command in `cypress/support/commands.js`. I also used Cypress aliases (`as('usernameField')` and `as('loginBtn')`) to reuse element references cleanly within the same test.