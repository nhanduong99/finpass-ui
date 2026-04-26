
describe("User", ()=>{

  it("Creates an Admin user", ()=>{

    cy.sessionLogin(Cypress.env('USERNAME'), Cypress.env('PASSWORD'));
    cy.visitAdmin('/admin/users');

    //Open add user modal
    cy.get("button", {timeout: 10000}).contains("Add New User").should('be.visible').should('not.be.disabled').click();
    //Fill out form
    cy.get('[test-id="user-modal-first-name"]', {timeout: 20000}).should('be.visible').type('regression');
    cy.get('[test-id="user-modal-last-name"]').should('be.visible').type('test');
    const uniqueEmail = `test-${Date.now()}@test.com`
    cy.get('[test-id="user-modal-email"]').should('be.visible').type(uniqueEmail);
    cy.get('[test-id="user-modal-confirm-email"]').should('be.visible').type(uniqueEmail);
    cy.get('[test-id="user-modal-mobile-phone"]').should('be.visible').type('5555555555');
    cy.get('[test-id="user-modal-confirm-mobile-phone"]').should('be.visible').type('5555555555');
    cy.get('label[for="accessAllTimingRisks-left"]').click();
    cy.get('label[for="accessAllClients-left"]').click();
    //Save
    cy.get('button').contains("Add User").should('be.visible').should('not.be.disabled').click()

  })

})
