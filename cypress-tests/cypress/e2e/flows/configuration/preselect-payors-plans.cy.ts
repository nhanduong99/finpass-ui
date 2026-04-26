describe('Preselect Payors and Plans', () => {

  beforeEach(() => {

    cy.intercept('GET',
        '/configuration/v2/configuration/payor?offset=*&limit=*').
        as('getPayors');

    cy.intercept('POST', '/clients/v2/facility/*/payor').as('savePayor');
    cy.intercept('POST', `/clients/v2/facility/*/payor/*/plan`).
        as('savePlan');
    cy.intercept('GET', `/clients/v2/client/facility/*/plan/loc`).
        as('getFacPayorPlans');
    cy.intercept('DELETE', `/clients/v2/facility/*/payor/*`).
        as('deletePayor');
    cy.intercept('PUT', '/clients/v2/facility/*/payor/*').as('updatePayor');
    cy.intercept('PUT', '/clients/v2/facility/*/payor/*/plan/*').
        as('updatePlan');

    cy.sessionLogin(Cypress.env('USERNAME'), Cypress.env('PASSWORD'));
    cy.visitAdmin('/clients/108718');

    cy.get('[id="client-view-select"]', {timeout: 10000}).
        should('be.visible').
        click().
        get('li[data-value="FinAdvisor"]').
        click();

    cy.wait('@getPayors');

    cy.contains('button', 'Preselect Payors/Plans', {timeout: 4000}).click();

  });

  it("Creates, updates, deletes Payors and Plans for Test Facility ", ()=>{

    cy.wait('@getFacPayorPlans', {timeout: 10000}).then((interception) => {

      //If plan already exists, delete it first
      const payor = interception?.response?.body?.facilityPayors.find((facPayor: any) =>{
        return facPayor.cfgPayorId === 18
      })

      if(payor){
        const plan = payor.facilityPayorPlans.find((facPlan: any) => {
          return facPlan.cfgPayorPlanId === 70
        })
        if(plan){
          cy.get('label[for="checkbox-plan-70"]').click();
          cy.get('input[id="checkbox-plan-70"]')
          .should('not.be.checked');
          cy.get('[test-id="payor-plan-save-btn"]')
          .click();
          cy.wait('@deletePayor')
          cy.wait('@getFacPayorPlans', {timeout: 10000})
        }
      }
    })

    // 1.Save

    // Select payor/plan from modal
    cy.get('[test-id="preselect-payors-plan-add-btn"]')
    .should('be.visible')
    .click();
    cy.get('[test-id="modal-payors-plans-search"]')
    .should('be.visible')
    .type("bright")
    cy.get('label[for="checkbox-modal-plan-70"]', {timeout: 10000})
    .should('be.visible')
    .click();
    cy.get('input[id="checkbox-modal-plan-70"]', {timeout: 10000})
    .should('be.checked');
    cy.get('[test-id="modal-payor-plan-exit-btn"]')
    .click();

    // Check selected payor/plan list
    cy.get('label[for="checkbox-plan-70"]')
    .should('be.visible');
    cy.get('input[id="checkbox-plan-70"]')
    .should('be.checked');

    // Exit without saving to check warning message
    cy.get('[test-id="implementation-clients-exit-btn"]').should('be.visible')
    .click();
    cy.contains(`There are unsaved changes. Please click save before exiting.`).should('be.visible');

    // Interact with input fields
    cy.get('[test-id="payor-18-override-name"]').type('test1');
    cy.get('[test-id="payor-18-override-code"]').type('test2');
    cy.get('label[for="checkbox-payor-18-inn"]')
    .click();
    cy.get('input[id="checkbox-payor-18-inn"]')
    .should('be.checked');
    cy.get('[test-id="plan-70-override-name"]').type('test3');
    cy.get('[test-id="plan-70-override-code"]').type('test4');

    cy.get('[test-id="payor-plan-save-btn"]')
    .click();

    let facilityPayorId: string;

    cy.wait('@savePayor', {timeout: 10000}).then((interception) => {
      facilityPayorId = interception?.response?.body.facilityPayorId;
      expect(interception?.response?.body.clientFacilityId).equals(110377)
      expect(interception?.response?.body.facilityPayorCode).equals("test2")
      expect(interception?.response?.body.facilityPayorName).equals("test1")
      expect(interception?.response?.body.inNetwork).equals(true)
    })
    cy.wait('@savePlan', {timeout: 10000}).then((interception) => {
      expect(interception?.response?.body.clientFacilityId).equals(110377)
      expect(interception?.response?.body.facilityPayorPlanCode).equals("test4")
      expect(interception?.response?.body.facilityPayorPlanName).equals("test3")
    })

    cy.wait('@getFacPayorPlans', {timeout: 30000})

    cy.contains('Facility Payors and Plans Saved').should('be.visible')

    cy.get('[test-id="payor-18-override-name"]').should('have.value','test1');
    cy.get('[test-id="payor-18-override-code"]').should('have.value','test2');
    cy.get('input[id="checkbox-payor-18-inn"]')
    .should('be.checked');
    cy.get('[test-id="plan-70-override-name"]').should('have.value', 'test3');
    cy.get('[test-id="plan-70-override-code"]').should('have.value','test4');

    // 2.Update

    cy.get('[test-id="payor-18-override-name"]').type('{selectall}{backspace}', {delay: 500});
    cy.get('[test-id="payor-18-override-code"]').clear()
    cy.get('label[for="checkbox-payor-18-inn"]').click();
    cy.get('[test-id="plan-70-override-name"]').clear()
    cy.get('[test-id="plan-70-override-code"]').clear()

    cy.get('[test-id="payor-plan-save-btn"]')
    .click();

    cy.wait('@updatePayor', {timeout: 10000}).then((interception) => {
      expect(interception?.response?.body.facilityPayorCode).equals(null)
      expect(interception?.response?.body.facilityPayorName).equals(null)
      expect(interception?.response?.body.inNetwork).equals(false)
    })
    cy.wait('@updatePlan', {timeout: 10000}).then((interception) => {
      expect(interception?.response?.body.facilityPayorPlanCode).equals(null)
      expect(interception?.response?.body.facilityPayorPlanName).equals(null)
    })

    cy.contains('Facility Payors and Plans Saved').should('be.visible')

    cy.wait('@getFacPayorPlans',{timeout: 10000})

    cy.get('[test-id="payor-18-override-name"]').should('have.value','');
    cy.get('[test-id="payor-18-override-code"]').should('have.value','');
    cy.get('input[id="checkbox-payor-18-inn"]')
    .should('not.be.checked');
    cy.get('[test-id="plan-70-override-name"]').should('have.value', '');
    cy.get('[test-id="plan-70-override-code"]').should('have.value','');

    // 3.Delete

    cy.get('[test-id="payor-18-override-name"]').type('test');
    cy.get('label[for="checkbox-plan-70"]').should('be.visible').click();
    cy.get('input[id="checkbox-plan-70"]')
    .should('not.be.checked');
    cy.get('[test-id="payor-plan-save-btn"]')
    .click();
    cy.wait('@deletePayor').then((interception)=>{
      const url = new URL(interception.request.url);
      const path = url.pathname;
      expect(path.includes(facilityPayorId)).equals(true);
      expect(interception.response?.statusCode).equals(202);
    })
    cy.wait('@getFacPayorPlans', {timeout: 10000})

    cy.get('[test-id="payor-18-override-name"]').should('not.exist');
    cy.get('[test-id="payor-18-override-code"]').should('not.exist');
    cy.get('input[id="checkbox-payor-18-inn"]').should('not.exist');
    cy.get('[test-id="plan-70-override-name"]').should('not.exist');
    cy.get('[test-id="plan-70-override-code"]').should('not.exist');


  })

  it('Creates payors and plans for the correct facility', () => {

    /**
     * Creating payor and plan for different facilities to make sure
     * they get saved to the correct facility.
     * */

    //Selecting Test Facility 2
    cy.get('[test-id="client-facility-dropdown"]', {timeout: 10000}).
        should('be.visible').
        click().
        get('li[data-value="110380"]').
        click();

    selectFacilityPayorPlan()

    cy.wait('@savePayor', {timeout: 10000}).then((interception) => {
      expect(interception?.response?.body.clientFacilityId).equals(110380);
      expect(interception?.response?.body.facilityPayorCode).equals(null);
      expect(interception?.response?.body.facilityPayorName).equals(null);
      expect(interception?.response?.body.inNetwork).equals(false);
    });
    cy.wait('@savePlan', {timeout: 10000}).then((interception) => {
      expect(interception?.response?.body.clientFacilityId).equals(110380);
      expect(interception?.response?.body.facilityPayorPlanCode).equals(null);
      expect(interception?.response?.body.facilityPayorPlanName).equals(null);
    });

    cy.wait('@getFacPayorPlans', {timeout: 30000});
    cy.contains('Facility Payors and Plans Saved').should('be.visible');

    cleanUpSavedPayorPlan()

    //Selecting Test Facility
    cy.get('[test-id="client-facility-dropdown"]', {timeout: 10000}).
        should('be.visible').
        click().
        get('li[data-value="110377"]').
        click();

    selectFacilityPayorPlan()

    cy.wait('@savePayor', {timeout: 10000}).then((interception) => {
      expect(interception?.response?.body.clientFacilityId).equals(110377);
      expect(interception?.response?.body.facilityPayorCode).equals(null);
      expect(interception?.response?.body.facilityPayorName).equals(null);
      expect(interception?.response?.body.inNetwork).equals(false);
    });
    cy.wait('@savePlan', {timeout: 10000}).then((interception) => {
      expect(interception?.response?.body.clientFacilityId).equals(110377);
      expect(interception?.response?.body.facilityPayorPlanCode).equals(null);
      expect(interception?.response?.body.facilityPayorPlanName).equals(null);
    });

    cy.wait('@getFacPayorPlans', {timeout: 30000});

    cy.contains('Facility Payors and Plans Saved').should('be.visible');

    cleanUpSavedPayorPlan()

  });

});

const selectFacilityPayorPlan = () => {

  cy.wait('@getFacPayorPlans', {timeout: 20000}).then((interception) => {

    //If plan already exists, delete it first
    const payor = interception?.response?.body?.facilityPayors.find(
        (facPayor: any) => {
          return facPayor.cfgPayorId === 2;
        });

    if (payor) {
      const plan = payor.facilityPayorPlans.find((facPlan: any) => {
        return facPlan.cfgPayorPlanId === 6;
      });
      if (plan) {
        cy.get('label[for="checkbox-plan-6"]', {timeout: 20000}).should('be.visible').click();
        cy.get('input[id="checkbox-plan-6"]').should('not.be.checked');
        cy.get('[test-id="payor-plan-save-btn"]').click();
        cy.wait('@deletePayor');
        cy.wait('@getFacPayorPlans', {timeout: 10000})
      }
    }
  });

  // Select payor/plan from modal
  cy.get('[test-id="preselect-payors-plan-add-btn"]').
      should('be.visible').
      click();
  cy.get('[test-id="modal-payors-plans-search"]').
      should('be.visible').
      type('absolute total care');
  cy.get('label[for="checkbox-modal-plan-6"]', {timeout: 10000}).
      should('be.visible').
      click();
  cy.get('input[id="checkbox-modal-plan-6"]', {timeout: 10000}).
      should('be.checked');
  cy.get('[test-id="modal-payor-plan-exit-btn"]').click();

  // Check selected payor/plan list
  cy.get('label[for="checkbox-plan-6"]', {timeout: 20000}).should('be.visible');
  cy.get('input[id="checkbox-plan-6"]').should('be.checked');

  cy.get('[test-id="payor-plan-save-btn"]').click();
}

const cleanUpSavedPayorPlan = () => {

  cy.get('[test-id="payor-2-override-name"]').type('test');
  cy.get('label[for="checkbox-plan-6"]', {timeout: 20000}).should('be.visible').click();
  cy.get('input[id="checkbox-plan-6"]')
  .should('not.be.checked');
  cy.get('[test-id="payor-plan-save-btn"]')
  .click();
  cy.wait('@deletePayor')
  cy.wait('@getFacPayorPlans', {timeout: 10000})
}