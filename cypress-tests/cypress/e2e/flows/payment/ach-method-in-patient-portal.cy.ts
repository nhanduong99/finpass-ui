//make sure /specialist/dashboard/136057 has pending remaining balance and remaining balance with $2113 before run test, otherwise make adjustment to correct. 
describe('Unverified ACH IOC should display correctly ', function() {

  beforeEach(() => {
    // presets: https://docs.cypress.io/api/commands/viewport
    // to make sure the date picker doesn't render in mobile mode
    cy.viewport('macbook-13')
    // cy.patientLogin(Cypress.env('PATIENT_PORTAL_USERNAME_ACH'), Cypress.env('PATIENT_PORTAL_PASSWORD'));
    cy.patientLogin('mandy.yan+achcypresstest@finpay.net', 'Testing12345!'); // temporarily hardcoding user info to avoid gitlab var changes
  })

  it('ACH Verification process should display correctly in unverified IOC', () => {
    cy.wait(40000);
    cy.get('h1[data-testid="ioc-clientname"]').should('have.text', '123 Company B');
    cy.get('h1[data-testid="ioc-facilityname"]').should('have.text', '123 facility B');
    cy.get("div").contains("ACH Deposit Verification").should('exist');
    cy.get("div").contains(new RegExp("^" + 'Verify' + "$", "g")).should('exist');
  })

  it('ACH option should not display in patient portal for converted IOC', () => {
    cy.get('h1[data-testid="ioc-clientname"]').should('have.text', '123 Company B');
    cy.get('h1[data-testid="ioc-facilityname"]').should('have.text', '123 facility B');

    cy.get('#payment-programs-offered[data-testid="payment-progress"]').click();
    cy.get('div.Mui-expanded button').contains('One Time Payment').click();
    cy.wait(5000);
    cy.get('input[name="amount"]').type('2');
    cy.get('label[for="useExistingSource-right"]').click();
    cy.get("div").contains("Credit Card").should('exist');
    cy.get("div").contains(new RegExp("^" + 'ACH' + "$", "g")).should('not.be.visible');
    cy.get("div").contains(new RegExp("^" + 'Cancel' + "$", "g")).click();
  })

})
