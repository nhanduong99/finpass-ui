// https://github.com/cypress-io/cypress-example-recipes/tree/master/examples/fundamentals__add-custom-command
declare namespace Cypress {
    interface Chainable {
      /**
       * Custom command to select DOM element by data-cy attribute.
       * @example cy.dataCy('greeting')
      */
      sessionLogin(username: string, password: string): Chainable<Element>
    }
  }