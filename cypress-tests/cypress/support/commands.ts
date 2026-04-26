/// <reference types="cypress" />
// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
// declare global {
//   namespace Cypress {
//     interface Chainable {
//       login(email: string, password: string): Chainable<void>
//       drag(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       dismiss(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       visit(originalFn: CommandOriginalFn, url: string, options: Partial<VisitOptions>): Chainable<Element>
//     }
//   }
// }
// const adminPortalBaseUrl = process.env.ADMIN_ENVIRONMENT_URL || 'https://admin.qa.finpay.net'
// const patientPortalBaseUrl = process.env.PATIENT_ENVIRONMENT_URL ||'https://qa.myfinpay.net'

Cypress.Commands.add('visitAdmin', url => {
  cy.visit(Cypress.env('ADMIN_ENVIRONMENT_URL') + `${url}`, { timeout: 30000 });
});

Cypress.Commands.add('login', (username, password) => {
  cy.visit(Cypress.env('ADMIN_ENVIRONMENT_URL'), { timeout: 30000 });
  cy.get('input[placeholder="Enter Your Email Address"]')
    .first()
    .type(username);
  cy.get('input[placeholder="Enter Your Password"]').first().type(password);
  cy.contains('Login').click();
});

Cypress.Commands.add('sessionLogin', (username, password) => {
  cy.session([username, password], () => {
    cy.visit(Cypress.env('ADMIN_ENVIRONMENT_URL'), { timeout: 30000 });
    cy.get('input[placeholder="Enter Your Email Address"]')
      .first()
      .type(username);
    cy.get('input[placeholder="Enter Your Password"]')
      .first()
      .type(password);
    cy.contains('Login').click();

    // need to wait for cognito and redirect to happen successfully
    // then test can cy.visit where it needs to go
    cy.wait(5000);
  });
});

Cypress.Commands.add('patientLogin', (username, password) => {
  cy.session([username, password], () => {
    cy.visit(Cypress.env('PATIENT_ENVIRONMENT_URL'), { timeout: 30000 });
    cy.get('input[placeholder="Enter Your Email Address"]')
      .first()
      .type(username);
    cy.get('input[placeholder="Enter Your Password"]')
      .first()
      .type(password);
    cy.contains('Login').click();

    // need to wait for cognito and redirect to happen successfully
    // then test can cy.visit where it needs to go
    cy.wait(5000);
  });
});

Cypress.Commands.add('getStripeField', (obj: any, attempts = 0) => {
  let { iframeSelector, fieldSelector } = obj;
  Cypress.log({
    displayName: 'getStripeField',
    message: `${fieldSelector}: ${attempts}`,
  });

  if (attempts > 5) throw new Error('too many attempts');

  return cy
    .get(iframeSelector, { timeout: 10_000, log: false })
    .its('0.contentWindow.window.document', { log: false })
    .find('body', { log: false })
    .then(body => {
      const stripeField = body.find(fieldSelector);
      if (!stripeField.length) {
        return cy.wait(300, { log: false }).then(() => {
          cy.getStripeField(
            { iframeSelector, fieldSelector },
            ++attempts
          );
        });
      } else {
        return cy.wrap(stripeField);
      }
    });
});

Cypress.Commands.add('createPatientAndIoc', () => {
  cy.intercept('POST', '/patient/v2/patient').as('createPatient');
  cy.intercept('GET', '/clients/v2/client?includeFacility=true').as(
    'fetchClients'
  );
  cy.intercept(
    'POST',
    '/patient-encounter/v2/patient/encounter?minor_version=1'
  ).as('createIoc');

  cy.visitAdmin('/specialist/dashboard');
  // create new patient -> return patient_id
  const currentDateTimeStamp = new Date().valueOf();
  cy.get('button').contains('Add Patient Record').click();
  cy.wait('@fetchClients');
  cy.get('input[name="clientId"]')
    .parent()
    .click()
    .get('ul > li[data-value="101643"]')
    .click();
  cy.get('input[name="firstName"]').type('Test');
  cy.get('input[name="lastName"]').type(`Test ${currentDateTimeStamp}`);
  cy.get('input[name="email"]').type(
    `test+${currentDateTimeStamp}@finpay.net`
  );
  cy.get('input[name="retypeEmail"]').type(
    `test+${currentDateTimeStamp}@finpay.net`
  );
  cy.get('input[name="firstPhone"]').type('9099900099');
  cy.get('input[name="leaveVoicemail"]')
    .parent('div')
    .get('label[for="leaveVoicemail-left"]')
    .click();
  cy.get('input[name="receiveSMSMessages"]')
    .parent('div')
    .get('label[for="receiveSMSMessages-left"]')
    .click();
  cy.get('input[name="streetAddress1"]').type('Test Test Street');
  cy.get('input[name="city"]').type('Bone');
  cy.get('input[name="state"]')
    .parent()
    .click()
    .get('ul > li[data-value="ID"]')
    .click();
  cy.get('input[name="zipCode"]').type('87505');
  cy.get('[data-test="date-input"]').type('01011980');
  cy.wait(5000);
  cy.get('button').contains('Save').click();
  cy.wait('@createPatient');
  cy.url().should(
    'include',
    `${Cypress.env('ADMIN_ENVIRONMENT_URL')}/specialist/dashboard/`
  );
  cy.get('button').contains('Instance Of Care').click();
  cy.wait(20000);
  // create new ioc ->
  cy.get('button').contains('Add Instance Of Care').click();
  cy.get('input[name="facility"]')
    .parent()
    .click()
    .get('ul > li[data-value="103965"]')
    .click();
  cy.get('input[name="pfrAmt"]').type('1111');
  cy.get('input[name="timingRisk"]')
    .parent()
    .click()
    .get('ul > li[data-value="1"]')
    .click();
  cy.get('input[name="payorRisk"]')
    .parent()
    .click()
    .get('ul > li[data-value="1"]')
    .click();
  cy.get('input[name="riskClass"]')
    .parent()
    .click()
    .get('ul > li[data-value="1"]')
    .click();
  cy.get('.button').contains('Save').click();
  cy.wait('@createIoc');
});

declare namespace Cypress {
  interface Chainable {
    login(username: string, password: string): void;
    getStripeField(obj: any, attempts: number): any;
    forceVisit(url: string): void;
    visitAdmin(url: string): void;
    patientLogin(username: string, password: string): void;
    createPatientAndIoc(): void;
  }
}
