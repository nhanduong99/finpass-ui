//make sure /specialist/dashboard/136057 has pending remaining balance and remaining balance with $2113 before run test, otherwise make adjustment to correct. 
describe('Patient successful one time payment should display correctly', function() {

  beforeEach(() => {
    // presets: https://docs.cypress.io/api/commands/viewport
    // to make sure the date picker doesn't render in mobile mode
    cy.viewport('macbook-13')
    cy.patientLogin(Cypress.env('PATIENT_PORTAL_USERNAME'), Cypress.env('PATIENT_PORTAL_PASSWORD'));
  })

  it('Should take a payment using existing ach method', () => {
    cy.wait(40000);
    cy.get('h1[data-testid="ioc-clientname"]').should('have.text', '123 Company B');
    cy.get('h1[data-testid="ioc-facilityname"]').should('have.text', '123 facility B');

    cy.get('#payment-programs-offered[data-testid="payment-progress"]').click();
    cy.get('div.Mui-expanded button').contains('One Time Payment').click();
    cy.wait(5000);
    cy.get('input[name="amount"]').type('2');
    cy.get('div[data-testid="existing-payment-methods"] span.button').click();
    cy.get('ul li[data-testid="us_bank_account"]').click();
    cy.get('button').contains(new RegExp("^" + 'Pay' + "$", "g")).last().click();
    cy.wait(5000);
    cy.get('div[data-testid="transaction-list"] .MuiGrid-root.MuiGrid-container.MuiGrid-spacing-xs-2:last-of-type').contains('ACH', {timeout: 40000});
  })

  it('Should take a payment using new CC method', () => {
    cy.reload();
    cy.wait(40000);
    cy.get('h1[data-testid="ioc-clientname"]').should('have.text', '123 Company B');
    cy.get('h1[data-testid="ioc-facilityname"]').should('have.text', '123 facility B');

    cy.get('#payment-programs-offered[data-testid="payment-progress"]').click();
    cy.get('div.Mui-expanded button').contains('One Time Payment').click();
    cy.wait(5000);
    cy.get('input[name="amount"]').type('2');

    cy.get('label[for="useExistingSource-right"]').click();
    cy.wait(3000);
    
    const currentDate  = new Date().toString()
    cy.get('input[name="nameOnCard"]').type(`Haider Syed+ ${currentDate}`);
    cy.get('button').contains(new RegExp("^" + 'Pay' + "$", "g")).last().should('be.disabled');
    cy.getStripeField({
      iframeSelector: 'iframe[title="Secure card payment input frame"]', 
      fieldSelector: 'div.CardNumberField-input-wrapper'
    },0)
    .type('4242424242424242')
    cy.getStripeField({
      iframeSelector: 'iframe[title="Secure card payment input frame"]', 
      fieldSelector: '[name="exp-date"]'
    },0)
    .type('0433')

    cy.getStripeField({
      iframeSelector: 'iframe[title="Secure card payment input frame"]', 
      fieldSelector: '[name="cvc"]'
    },0)
    .type('422')

    cy.getStripeField({
      iframeSelector: 'iframe[title="Secure card payment input frame"]', 
      fieldSelector: '[name="postal"]'
    },0)
    .type('42424')
    cy.get('button').contains(new RegExp("^" + 'Pay' + "$", "g")).last().click();
    cy.get('div[data-testid="transaction-list"] .MuiGrid-root.MuiGrid-container.MuiGrid-spacing-xs-2:last-of-type').contains('CC');
    cy.get('div[data-testid="transaction-list"] .MuiGrid-root.MuiGrid-container.MuiGrid-spacing-xs-2:last-of-type').contains('Success');
  })

  it('Should take a payment using new CC method as recurring', () => {
    cy.reload();
    cy.wait(40000);
    cy.get('h1[data-testid="ioc-clientname"]').should('have.text', '123 Company B');
    cy.get('h1[data-testid="ioc-facilityname"]').should('have.text', '123 facility B');

    cy.get('#payment-programs-offered[data-testid="payment-progress"]').click();
    cy.get('div.Mui-expanded button').contains('One Time Payment').click();
    cy.wait(5000);
    cy.get('input[name="amount"]').type('2');

    cy.get('label[for="useExistingSource-right"]').click();
    cy.wait(3000);
    
    const currentDate  = new Date().toString()
    cy.get('input[name="nameOnCard"]').type(`Haider Syed+ ${currentDate}`);
    cy.get('button').contains(new RegExp("^" + 'Pay' + "$", "g")).last().should('be.disabled');
    cy.getStripeField({
      iframeSelector: 'iframe[title="Secure card payment input frame"]', 
      fieldSelector: 'div.CardNumberField-input-wrapper'
    },0)
    .type('4242424242424242')
    cy.getStripeField({
      iframeSelector: 'iframe[title="Secure card payment input frame"]', 
      fieldSelector: '[name="exp-date"]'
    },0)
    .type('0433')

    cy.getStripeField({
      iframeSelector: 'iframe[title="Secure card payment input frame"]', 
      fieldSelector: '[name="cvc"]'
    },0)
    .type('422')
    // cy.get('label[for="useAsRecurringSource-left"]').click();

    cy.getStripeField({
      iframeSelector: 'iframe[title="Secure card payment input frame"]', 
      fieldSelector: '[name="postal"]'
    },0)
    .type('42424')
    cy.get('button').contains(new RegExp("^" + 'Pay' + "$", "g")).last().click();
    cy.get('div[data-testid="transaction-list"] .MuiGrid-root.MuiGrid-container.MuiGrid-spacing-xs-2:last-of-type').contains('CC');
    cy.get('div[data-testid="transaction-list"] .MuiGrid-root.MuiGrid-container.MuiGrid-spacing-xs-2:last-of-type').contains('Success');
  })
})
