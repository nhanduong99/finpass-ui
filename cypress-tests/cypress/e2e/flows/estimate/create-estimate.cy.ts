
describe("Estimate", ()=>{

    describe("FinAdvisor", ()=>{

        it("Creates an estimate", ()=>{

            cy.intercept('GET', '/estimation/v2/estimation').as('getEstimates')
            cy.intercept('GET', '/configuration/v2/configuration/levelofcare').as('getLevelOfCareMasterList')
            cy.intercept('GET', '/clients/v2/client/100093/levelofcare').as('getClientLevelsOfCare')
            cy.intercept('POST', '/estimation/v2/estimation').as('createEstimate')

            cy.sessionLogin(Cypress.env('USERNAME'), Cypress.env('PASSWORD'));
            cy.visitAdmin('/admissions-advisor')

            // 1. Select Advisor Patient's VOB
            cy.get('button', {timeout: 10000}).contains("Search Patient").should('be.visible').click();
            cy.get('[test-id="patient-search-modal-input"]', {timeout: 20000})
            .should('be.visible').type('"cypress estimate"')
            cy.get('tr', { timeout: 10000 }).contains("cypress estimate").should('be.visible')
            cy.get('[test-id="11561-patient-open"]').should('be.visible').click()
            cy.get('[test-id="8990-vob-select"]').should('be.visible').click()

            // 2. Run PFR Estimator
            cy.get('button', {timeout: 10000}).contains("Run PFR Estimator").should('be.visible').click();
            cy.wait('@getEstimates')

            // 3. Add Levels of Care
            cy.get('button', {timeout: 10000}).contains("Add Levels of Care").should('be.visible').click();

            cy.wait('@getLevelOfCareMasterList');
            cy.wait('@getClientLevelsOfCare');

            cy.get('[test-id="select-loc-modal-checkbox-3"]').parent().within(() => {
                cy.get('input[type="checkbox"]').first().check();
            });

            cy.get('button').contains("Save").should('be.visible').should('be.enabled').click();

            // 4. Save Estimate
            cy.get('[test-id="save-estimate-btn"]').should('be.visible').click()

            cy.wait('@createEstimate').then((interception) => {
                expect(interception.response?.statusCode).equals(201);
            });
        })
    })
})