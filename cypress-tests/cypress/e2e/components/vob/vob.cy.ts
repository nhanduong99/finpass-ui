it('Should disable Add VOB button while missing DOB ', () => {
    // create alias for client fetch, to wait on it later
    cy.intercept('GET', '/clients/v2/client?includeFacility=*').as('fetchClients')
    cy.intercept('GET', '/clients/v2/client/100093/facility').as('fetchSquareFacilities')
    cy.intercept('GET', '/clients/v2/client/facility/100121/plan/loc').as('fetchSMGPayers')

    cy.sessionLogin(Cypress.env('PES_USERNAME'), Cypress.env('PES_PASSWORD'));

    // https://www.cypress.io/blog/2021/08/04/authenticate-faster-in-tests-cy-session-command
    // Note that, in order to ensure sessions are created consistently, 
    // Cypress clears the page after cy.session() is called,
    // so cy.visitAdmin() will always need to be called explicitly afterwards.
    cy.visitAdmin('/admissions-advisor')

    // wait for client list to fetch and populate the dropdown
    cy.wait('@fetchClients')

    // we have many calls, and a few duplicate calls
    // TODO: Remove duplicate calls from the code
    // TODO: Mock/wait all the other calls (userprofile, stripe, etc)
    // TODO: Remove this wait
    // https://finpay.atlassian.net/browse/FPS-7381
    cy.wait(5000)
    
    // for selecting an item from an MUI 'select' component
    // https://stackoverflow.com/questions/65363508/how-to-trigger-material-ui-select-in-cypress
    cy.get('input[name="client"]').parent().click()
    cy.get('ul > li[data-value="100093"]').click();

    cy.wait('@fetchSquareFacilities')

    cy.get('input[name="facility"]').parent().click()
    cy.get('ul > li[data-value="100121"]').click();
    
    cy.wait('@fetchSMGPayers')
    
    cy.get('input[name="firstName"]').type("Banana");
    cy.get('input[name="lastName"]').type("Bob");
    
    cy.get('input[name="payer"]').click().get('li[data-option-index="1"]').click();
    cy.get('input[name="plan"]').click().get('li[data-option-index="0"]').click();

    cy.get('button').contains("Add VOB").should("be.disabled")
})

it('Should enable Add VOB button when DOB is provided', () => {
    // create alias for client fetch, to wait on it later
    cy.intercept('GET', '/clients/v2/client?includeFacility=true').as('fetchClients')
    cy.intercept('GET', 'clients/v2/client/100093/facility').as('fetchSquareFacilities')
    cy.intercept('GET', 'clients/v2/client/facility/100121/plan/loc').as('fetchSMGPayers')

    cy.sessionLogin(Cypress.env('PES_USERNAME'), Cypress.env('PES_PASSWORD'));

    cy.visitAdmin('/admissions-advisor')

    // wait for client list to fetch and populate the dropdown
    cy.wait('@fetchClients')

    // we have many calls, and a few duplicate calls
    // TODO: Remove duplicate calls from the code
    // TODO: Mock/wait all the other calls (userprofile, stripe, etc)
    // TODO: Remove this wait
    // https://finpay.atlassian.net/browse/FPS-7381
    cy.wait(5000)
    
    // for selecting an item from an MUI 'select' component
    // https://stackoverflow.com/questions/65363508/how-to-trigger-material-ui-select-in-cypress
    cy.get('input[name="client"]').parent().click()
    cy.get('ul > li[data-value="100093"]').click();

    cy.wait('@fetchSquareFacilities')

    cy.get('input[name="facility"]').parent().click()
    cy.get('ul > li[data-value="100121"]').click();
    
    cy.wait('@fetchSMGPayers')
    
    cy.get('input[name="firstName"]').type("Banana");
    cy.get('input[name="lastName"]').type("Bob");

    cy.get('[data-test="date-input"]').type("01011980")
    
    cy.get('input[name="payer"]').click().get('li[data-option-index="1"]').click();
    cy.get('input[name="plan"]').click().get('li[data-option-index="0"]').click();

    cy.get('button').contains("Add VOB").should("be.enabled")

})
