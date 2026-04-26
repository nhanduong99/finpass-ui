 
describe('ACH payment method should not be added anymore after IOC is converted ', function() {
    beforeEach(() => {
      // presets: https://docs.cypress.io/api/commands/viewport
      // to make sure the date picker doesn't render in mobile mode
      cy.viewport('macbook-13')
      cy.sessionLogin(Cypress.env('USERNAME'), Cypress.env('PASSWORD'));
    })
  
    it('ACH option will not display in converted IOC', () => {
      cy.visitAdmin('/specialist/dashboard/137117');
      cy.get("button").contains("Instance Of Care").click();
      cy.wait(7000);
      cy.get("div").contains("Payment Status").click();
      cy.wait(5000)
  
      cy.get("button").contains("Take Payment").click();
      cy.wait(20000);
      cy.get('input[name="amount"]').type('1');
      cy.get('label[for="useExistingSource-right"]').click();
      cy.get("div").contains("Credit Card").should('exist');
      cy.get("div").contains("Cash").should('exist');
      cy.get("div").contains("Check").should('exist');
      cy.get("div").contains(new RegExp("^" + 'ACH' + "$", "g")).should('not.be.visible');
      cy.get("div").contains(new RegExp("^" + 'Cancel' + "$", "g")).click();
      
    })


    it('Workflow should be pending in converted IOC which has both unverified ach downpayment and credit card downpayment ', () => {
        cy.reload();
        cy.visitAdmin('/specialist/dashboard/137212');
        cy.get("button").contains("Instance Of Care").click();
        cy.wait(7000);
        cy.get("h3").contains("Converted, Pending - Awaiting ACH Verification").should('exist');
        cy.get("h3").contains("Converted, Pending - Awaiting ACH Verification").should('exist');
      })
  
  })