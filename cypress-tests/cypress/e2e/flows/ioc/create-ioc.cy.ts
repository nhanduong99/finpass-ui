
describe("Instance of Care - Finpass", ()=>{

  it("Creates an Instance of Care", ()=>{

    cy.sessionLogin(Cypress.env('USERNAME'), Cypress.env('PASSWORD'));
    cy.visitAdmin('/specialist/dashboard/137624')

    cy.get('[test-id="instance-of-care-tab"]', {timeout: 20000})
    .should('be.visible').click()

    //Open add instance of care modal
    cy.get('button').contains("Add Instance Of Care").should('be.visible').should('not.be.disabled').click();
    //Fill out form
    cy.get('[test-id="ioc-modal-provider"]', {timeout: 10000}).should('have.value', 100093);
    cy.get('input[name="facility"]').parent().click();
    cy.get('ul > li[data-value="100121"]').click();
    cy.get('[test-id="ioc-modal-clients-patient-account-id"]').type("test-account-id");
    const clientsPatientIOCId = new Date().toISOString()  //clientsPatientIOCId Needs to be unique
    cy.get('[test-id="ioc-modal-clients-patient-ioc-id"]').type(clientsPatientIOCId);
    cy.get('input[name="typeOfCare"]').parent().click();
    cy.get('ul > li[data-value="2"]').click();
    cy.get('[test-id="ioc-modal-pfr"]').type('333');
    cy.get('input[name="timingRisk"]').parent().click()
    cy.get('ul > li[data-value="1"]').click();
    cy.get('input[name="payorRisk"]').parent().click()
    cy.get('ul > li[data-value="1"]').click();
    cy.get('[test-id="ioc-modal-risk-class"]').invoke('val').then((value) =>{
      if(!value){
        cy.get('input[name="riskClass"]').parent().click()
        cy.get('ul > li[data-value="8"]').click();
      }
    })
    cy.get('[test-id="ioc-modal-risk-class"]').should('have.value', 8);
    //Save
    cy.get('button').contains("Save").should('be.visible').should('not.be.disabled').click()

  })

})