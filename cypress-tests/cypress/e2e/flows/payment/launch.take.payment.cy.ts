describe('FinAdvisor Launch Route - Take a Payment', () => {
    describe('Take a Payment from CRM through Launch route', () => {
        it('Take Payment as User with FinAdvisor role on existing Managed IOC', () => {
            const paymentAmount = '1'; // setting payment amount
            
            // Hard coding User w/ FinAdvisor only Role 
            cy.sessionLogin('stephen.hawk+faonly@finpay.net', 'Fauserrole1!');

            // Intercepts for all of the endpoints to wait for during the Launch route process
            cy.intercept('POST', '/payment/v2/payment').as('paymentRequest');
            cy.intercept('GET', '/salesforce/patient-record?clientId=*&leadId=*').as('getSalesforcePatientRecord')
            cy.intercept('GET', '/patient-encounter/v2/patient/encounter/keys?clientsPatientIOCId=*&clientId=*').as('getPatientEncounterKeysWithClientsPatientIOCId')
            cy.intercept('GET', '/estimation/v2/estimation/*').as('getPatientEstimation');
            cy.intercept('GET', '/patient-encounter/v2/patient/encounter/*').as('getPatientEncounter');
            cy.intercept('GET', '/vob/v2/vob/*').as('getVob');
            cy.intercept('GET', '/patient/v2/patient/*').as('getPatient');

            // Take a Payment URL from clients CRM - existing patient
            cy.visitAdmin('/admissions-advisor/inbound?clientsPatientIOCId=0068B000008MNVn&clientId=106134&op=pay');

            // Making the wait calls - adding longer timeout to avoid cypress errors
            cy.wait('@getSalesforcePatientRecord', { timeout: Cypress.config('responseTimeout') * 10 });
            cy.wait('@getPatientEncounterKeysWithClientsPatientIOCId', { timeout: Cypress.config('responseTimeout') * 10 });
            cy.wait('@getPatientEncounter', { timeout: Cypress.config('responseTimeout') * 10 });
            cy.wait('@getPatientEstimation', { timeout: Cypress.config('responseTimeout') * 10 });
            cy.wait('@getVob', { timeout: Cypress.config('responseTimeout') * 10 });
            cy.wait('@getPatient', { timeout: Cypress.config('responseTimeout') * 10 });

            // Making sure user is redirected to the right path
            cy.url().should('include', '/accessdenied');

            // Expect error message to appear
            cy.get('.MuiSnackbar-root').should('be.visible'); 
                
        });

        it('Take Payment as User with PES role on existing Managed IOC', () => {
            const paymentAmount = '1'; // setting payment amount
            const patientEmail = 'qa+richard@finpay.net';
            cy.sessionLogin('stephen.hawk+cypressPes@finpay.net', 'Fauserrole2!');
            
            // Intercepts for all of the endpoints to wait for during the Launch route process
            cy.intercept('POST', '/payment/v2/payment').as('paymentRequest');
            cy.intercept('GET', '/salesforce/patient-record?clientId=*&leadId=*').as('getSalesforcePatientRecord')
            cy.intercept('GET', '/patient-encounter/v2/patient/encounter/keys?clientsPatientIOCId=*&clientId=*').as('getPatientEncounterKeysWithClientsPatientIOCId')
            cy.intercept('GET', '/estimation/v2/estimation/*').as('getPatientEstimation');
            cy.intercept('GET', '/vob/v2/vob/*').as('getVob');
            cy.intercept('GET', '/patient/v2/patient/*').as('getPatient');
            cy.intercept('GET', '/patient-encounter/v2/patient/encounter/*').as('getPatientEncounter');

            // Take a Payment URL from clients CRM - existing patient
            cy.visitAdmin('/admissions-advisor/inbound?clientsPatientIOCId=0068B000008MNVn&clientId=106134&op=pay');

            // Making the wait calls - adding longer timeout to avoid cypress errors
            cy.wait('@getSalesforcePatientRecord', { timeout: Cypress.config('responseTimeout') * 10 });
            cy.wait('@getPatientEncounterKeysWithClientsPatientIOCId', { timeout: Cypress.config('responseTimeout') * 10 });
            cy.wait('@getPatientEstimation', { timeout: Cypress.config('responseTimeout') * 10 });
            cy.wait('@getVob', { timeout: Cypress.config('responseTimeout') * 10 });
            cy.wait('@getPatient', { timeout: Cypress.config('responseTimeout') * 10 });
            cy.wait('@getPatientEncounter', { timeout: 10000 });

            // Making sure user is redirected to the right path
            cy.url().should('include', '/specialist/dashboard');

            // Add payment amount to the modal
            cy.get('input[name="amount"]').type(paymentAmount);
            cy.get('input[name="receiptEmail"]').should('have.value', patientEmail);
            cy.get('input[name="paymentSources"]').should('not.have.value', '');
            cy.get('body').click();

            cy.wait(2000);

            // Click Pay button
            cy.get('button').contains('Pay').click();

            // Wait for Payment Request enpoint call to complete
            cy.wait('@paymentRequest', { timeout: Cypress.config('responseTimeout') * 10 }).then(interception => {

                const responseBody = interception?.response?.body;

                // setting expectations
                expect(interception?.response?.statusCode).to.equal(200);
                expect(responseBody).to.have.property('paymentId').that.is.gt(0);
                expect(responseBody).to.have.property('paymentStatus').that.is.equal("Success");
                expect(responseBody).to.have.property('paymentAmt').that.is.equal(Number(paymentAmount));
                
                // expect to see success message
                cy.get('.MuiSnackbar-root').should('be.visible'); 

                // // Leaving these commented out -- will use these saved values to confirm transactions
                // const paymentId = interception?.response?.body.paymentId;
                // cy.wrap(paymentId).as('paymentIdAlias');

                // const patientEncounterId = interception?.response?.body.patientEncounterId;
                // cy.wrap(patientEncounterId).as('patientEncounterIdAlias');

                // const patientId = interception?.response?.body.patientId;
                // cy.wrap(patientId).as('patientIdAlias');
                
                // const paymentAmt = interception?.response?.body.paymentAmt;
                // cy.wrap(paymentAmt).as('paymentAmtAlias');

                // const externalPaymentId = interception?.response?.body.externalPaymentId;
                // cy.wrap(externalPaymentId).as('externalPaymentIdAlias');
                
                
                // // navigate to transactions screen and confirm
                // click instance of care
                // cy.get('button').contains('Instance Of Care').click();  
                // cy.visit(`/specialist/dashboard/client/106134/patient/${patientId}`);
                
            });
        });
    });
});