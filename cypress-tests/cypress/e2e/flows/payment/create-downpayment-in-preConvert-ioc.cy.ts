describe('Downpayment was display correctly in pre convert IOC ', function() {
  beforeEach(() => {
    // presets: https://docs.cypress.io/api/commands/viewport
    // to make sure the date picker doesn't render in mobile mode
    cy.viewport('macbook-13')
    cy.sessionLogin(Cypress.env('USERNAME'), Cypress.env('PASSWORD'));
  })

  // Used for v2 take payment modal
  it.skip('Should create successful cc downpayment by adding new cc method' , () => {
    cy.visitAdmin('/specialist/dashboard/137059')
    cy.get("button").contains("Instance Of Care").click();
    cy.get("div").contains('Payment Program', {timeout: 40000})
    .should('be.visible')
    cy.get("div").contains("Payment Program").click();
    cy.wait(5000)
    


    cy.get("div").contains('Down Payment', {timeout: 40000})
    .should('be.visible')
    cy.get("div").contains('Recurring Payment', {timeout: 40000})
    .should('be.visible')
    // wait for loading couple elements
    cy.get('div[test-id="btn-add-payment"] button').contains("Add Payment", {timeout: 40000}).should('be.visible')
    cy.get('div[test-id="btn-add-payment"] button').first().click();
    cy.wait(7000)
    // check if form is invalid if any required field is empty
    cy.get('input[name="amount"]').type('2');
    cy.get('div.MuiDialogContent-root > div > div > div:nth-child(8) > span > div > div > div').click()
    cy.wait(3000)
    cy.get('li').contains('+ Add new payor').should('exist');
    cy.get('li').contains('+ Add new payor').click();
    cy.wait(1000)
    cy.get('input[name="receiptEmail"]').type('test@finpay.net');
    cy.wait(1000)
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
    cy.wait(5000)
    cy.get('button').contains(new RegExp("^" + 'Pay' + "$", "g")).last().click()
    cy.get("div").contains('Payment Program', {timeout: 40000})
    .should('be.visible')
    cy.wait(20000)
    // check downpayment is display as trx
    cy.get("div").contains("Payment Program").click({force:true,waitForAnimations: false});
    cy.wait(20000)
    cy.get('div.MuiGrid-root.MuiGrid-container.MuiGrid-spacing-xs-2.mx-1.pr-2.mt-2').contains('Success', {timeout: 40000})
    cy.get('div.MuiGrid-root.MuiGrid-container.MuiGrid-spacing-xs-2.mx-1.pr-2.mt-2').contains('CC', {timeout: 40000})
    .should('be.visible')
    

  })

  
  // Used for v2 take payment modal
  it.skip('Should create successful cc downpayment as recurring using existing cc method' , () => {
    cy.visitAdmin('/specialist/dashboard/137016')
    cy.get("button").contains("Instance Of Care").click();
    cy.get("div").contains("Payment Program").click();
    cy.wait(5000)
    


    cy.get("div").contains('Down Payment', {timeout: 40000})
    .should('be.visible')
    cy.get("div").contains('Recurring Payment', {timeout: 40000})
    .should('be.visible')
    // wait for loading couple elements
    cy.get('div[test-id="btn-add-payment"] button').contains("Add Payment", {timeout: 40000}).should('be.visible')
    cy.get('div[test-id="btn-add-payment"] button').contains("Add Payment").first().click();
    cy.wait(7000)
    // check if form is invalid if any required field is empty
    cy.get('input[name="amount"]').type('2');
    cy.get('label[for="useExistingSource-right"]').click();
    cy.wait(3000)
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
    .type('42424');
    // cy.get('label[for="useAsRecurringSource-left"]').click();
    cy.get('button').contains(new RegExp("^" + 'Pay' + "$", "g")).last().click()
    cy.wait(10000);
    // check downpayment is display as trx
    cy.get("div").contains("Payment Program").click();
    cy.wait(20000)
    cy.get('div.MuiGrid-root.MuiGrid-container.MuiGrid-spacing-xs-2.mx-1.pr-2.mt-2').contains('Success', {timeout: 40000})
    cy.get('div.MuiGrid-root.MuiGrid-container.MuiGrid-spacing-xs-2.mx-1.pr-2.mt-2').contains('CC', {timeout: 40000})
    .should('be.visible')

  })

  // Used for v2 take payment modal
  it.skip('Should create pending ach downpayment by exisiting verified ach method' , () => {
    cy.visitAdmin('/specialist/dashboard/136100')
    cy.get("button").contains("Instance Of Care").click();
    cy.get("div").contains("Payment Program").click();
    cy.wait(5000)


    cy.get("div").contains('Down Payment', {timeout: 40000})
    .should('be.visible')
    cy.get("div").contains('Recurring Payment', {timeout: 40000})
    .should('be.visible')
    // wait for loading couple elements
    cy.wait(7000)
    cy.get('div[test-id="btn-add-payment"] button').contains("Add Payment", {timeout: 40000}).should('be.visible')
    cy.get('div[test-id="btn-add-payment"] button').contains("Add Payment").first().click();
    cy.wait(7000)
    // check if form is invalid if any required field is empty
    cy.get('input[name="amount"]').type('2');    
    cy.get('div[data-testid="existing-payment-methods"] span.button').click();
    cy.get('ul li[data-testid="us_bank_account"]').click();
    cy.wait(3000)
    cy.get('button').contains(new RegExp("^" + 'Pay' + "$", "g")).last().click()
    cy.wait(10000)
    // check downpayment is display as trx
    cy.get("div").contains("Payment Program").click();
    cy.wait(20000)
    cy.get('div.MuiGrid-root.MuiGrid-container.MuiGrid-spacing-xs-2.mx-1.pr-2.mt-2').contains('ACH', {timeout: 40000})
    .should('be.visible')
    

  })

  // Used for v2 take payment modal
  it.skip('Should create successful cash downpayment' , () => {
    cy.visitAdmin('/specialist/dashboard/137022')
    cy.get("button").contains("Instance Of Care").click();
    cy.get("div").contains("Payment Program").click();
    cy.wait(5000)

    cy.get("div").contains('Down Payment', {timeout: 40000})
    .should('be.visible')
    cy.get("div").contains('Recurring Payment', {timeout: 40000})
    .should('be.visible')
    // wait for loading couple elements
    cy.get('div[test-id="btn-add-payment"] button').contains("Add Payment", {timeout: 40000}).should('be.visible')
    cy.get('div[test-id="btn-add-payment"] button').contains("Add Payment").first().click();
    cy.wait(7000)
    // check if form is invalid if any required field is empty
    cy.get('input[name="amount"]').type('2');
    cy.get('label[for="useExistingSource-right"]').click();
    cy.wait(3000)
    cy.get('label[test-id="Cash"]').click();
    cy.get('button').contains(new RegExp("^" + 'Pay' + "$", "g")).last().click()
    cy.wait(10000)
    // check downpayment is display as trx
    cy.get("div").contains("Payment Program").click();
    cy.wait(20000)
    cy.get('div.MuiGrid-root.MuiGrid-container.MuiGrid-spacing-xs-2.mx-1.pr-2.mt-2').contains('Success', {timeout: 40000})
    cy.get('div.MuiGrid-root.MuiGrid-container.MuiGrid-spacing-xs-2.mx-1.pr-2.mt-2').contains('At Facility', {timeout: 40000})
    .should('be.visible')


  })
})



