it('Should create patient (Finpass) ', () => {
    // presets: https://docs.cypress.io/api/commands/viewport
    // to make sure the date picker doesn't render in mobile mode
    cy.viewport('macbook-13')

    // intercept create patient to create an alias, to wait on it later.
    cy.intercept('POST', '/patient/v2/patient').as('createPatient')

    // create alias for client fetch, to wait on it later
    cy.intercept('GET', '/clients/v2/client?includeFacility=true').as('fetchClients')

    // mock response for IOC cards. They took too long and made the test inconsistent
    // cy.intercept('GET', '/patient-encounter/v2/patient/encounter?fetchIOCCards=true&offset=0&limit=4000&isConverted=false', {fixture: 'ioc-cards.json'}).as("fetchIOCCards")

    cy.sessionLogin(Cypress.env('PES_USERNAME'), Cypress.env('PES_PASSWORD'));

    // https://www.cypress.io/blog/2021/08/04/authenticate-faster-in-tests-cy-session-command
    // Note that, in order to ensure sessions are created consistently, 
    // Cypress clears the page after cy.session() is called,
    // so cy.visitAdmin() will always need to be called explicitly afterwards.
    cy.visitAdmin('/specialist/dashboard')

    // wait for mock cards to finish
    // cy.wait("@fetchIOCCards")

    cy.get("button").contains("Add Patient Record").click();

    // wait for client list to fetch and populate the dropdown
    cy.wait('@fetchClients')
    
    // fill in the form

    // for selecting an item from an MUI 'select' component
    // https://stackoverflow.com/questions/65363508/how-to-trigger-material-ui-select-in-cypress
    cy.get('input[name="clientId"]').parent().click().get('ul > li[data-value="100093"]').click();
    
    cy.get('input[name="firstName"]').type("Han");
    cy.get('input[name="lastName"]').type("Solo");

    cy.get('input[name="email"]').type("finpay@finpay.net");
    cy.get('input[name="retypeEmail"]').type("finpay@finpay.net");

    cy.get('input[name="firstPhone"]').type("9099900099");

    cy.get('input[name="streetAddress1"]').type("123 Bone Street");

    cy.get('input[name="city"]').type("Bone");

    cy.get('input[name="state"]').parent().click().get('ul > li[data-value="ID"]').click();

    cy.get('input[name="zipCode"]').type("87505");

    cy.get('[data-test="date-input"]').type("01011980")

    cy.get('.button').contains("Save").click();

    cy.wait('@createPatient')

    // check if redirected
    cy.url().should('include', `${Cypress.env("ADMIN_ENVIRONMENT_URL")}/specialist/dashboard/`)

    // check if first last name appears
    cy.get('h3').contains('Han Solo').should('be.visible')

  })
