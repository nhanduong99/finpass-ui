 
describe('Specialist payment was display correctly in converted IOC ', function() {
  beforeEach(() => {
    // presets: https://docs.cypress.io/api/commands/viewport
    // to make sure the date picker doesn't render in mobile mode
    cy.viewport('macbook-13')
    cy.sessionLogin(Cypress.env('USERNAME'), Cypress.env('PASSWORD'));
  })

  //make sure /specialist/dashboard/136043 has pending remaining balance and remaining balance with $2210 before run test, otherwise make adjustment to correct.
  it('Should take a specialist payment successfully by exisiting cc payment method', () => {
    cy.visitAdmin('/specialist/dashboard/136043');
    cy.get("button").contains("Instance Of Care").click();
    cy.wait(7000);
    cy.get("div").contains("Payment Status").click();
    cy.wait(5000)

    cy.get("button").contains("Take Payment").click();
    cy.wait(20000);
    cy.get('input[name="amount"]').type('1');
    cy.get('div[data-testid="existing-payment-methods"] span.button').click();
    cy.get('ul li[data-testid="card"]').click();
    cy.get('button').contains(new RegExp("^" + 'Pay' + "$", "g")).last().click();
    cy.wait(20000);
    cy.get('div[data-testid="transaction-list"] .MuiGrid-root.MuiGrid-container.MuiGrid-spacing-xs-2:last-of-type').contains('CC');
    cy.get('div[data-testid="transaction-list"] .MuiGrid-root.MuiGrid-container.MuiGrid-spacing-xs-2:last-of-type').contains('Success');
  })

  it('Should take a specialist payment successfully by exisiting ach payment method', () => {
    cy.visitAdmin('/specialist/dashboard/136043');
    cy.get("button").contains("Instance Of Care").click();
    cy.wait(7000);
    cy.get("div").contains("Payment Status").click();
    cy.wait(5000)

    cy.get("button").contains("Take Payment").click();
    cy.wait(20000);
    cy.get('input[name="amount"]').type('1');
    cy.get('div[data-testid="existing-payment-methods"] span.button').click();
    cy.get('ul li[data-testid="us_bank_account"]').click();
    cy.get('button').contains(new RegExp("^" + 'Pay' + "$", "g")).last().click();
    // TODO: find better solution than wait as discussed 06.27.24 Hawk and Haider
    cy.wait(20000);
    cy.get('div[data-testid="transaction-list"] .MuiGrid-root.MuiGrid-container.MuiGrid-spacing-xs-2:last-of-type').contains('ACH');
  })

  it('Should create successful cc downpayment by adding new cc method', () => {
    cy.visitAdmin('/specialist/dashboard/136102');

    cy.get("button").contains("Instance Of Care").click();
    cy.wait(3000)

    
    cy.get("div").contains("Payment Status").click();
    cy.wait(5000)
    cy.get("button").contains("Take Payment").click();
    cy.wait(7000);
    cy.get('input[name="amount"]').type('1');
    cy.get('label[for="useExistingSource-right"]').click();
    cy.wait(3000);

    const currentDate  = new Date().toString()
    cy.get('input[name="nameOnCard"]').type(`Mandy Yan + ${currentDate}`);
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
    cy.get('button').contains(new RegExp("^" + 'Pay' + "$", "g")).last().click()
    cy.get('div[data-testid="transaction-list"] .MuiGrid-root.MuiGrid-container.MuiGrid-spacing-xs-2:last-of-type').contains('CC');
    cy.get('div[data-testid="transaction-list"] .MuiGrid-root.MuiGrid-container.MuiGrid-spacing-xs-2:last-of-type').contains('Success');
  })
})
