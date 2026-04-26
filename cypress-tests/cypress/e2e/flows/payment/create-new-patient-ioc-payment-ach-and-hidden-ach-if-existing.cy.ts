describe('Patient with ACH payment method, convert and verify ', function () {
  beforeEach(() => {
    // presets: https://docs.cypress.io/api/commands/viewport
    // to make sure the date picker doesn't render in mobile mode
    cy.viewport('macbook-13');
    cy.sessionLogin(Cypress.env('USERNAME'), Cypress.env('PASSWORD'));
  });

  // Used for v2 take payment modal
  it.skip('Should hide the ACH payment method if an ACH payment method already exists', () => {
    cy.createPatientAndIoc();
    cy.wait(40000);
    // check the payment program and click to start
    cy.get('div')
      .contains('Payment Program', { timeout: 40000 })
      .should('be.visible') // Ensure it's visible
      .parent()
      .parent()
      .parent()
      .parent('div')
      .within(() => {
        cy.get('button').contains('Start').should('be.visible').click();
      });

    cy.wait(20000);

    cy.get(
      '.MuiPaper-root.MuiPaper-elevation.MuiPaper-rounded.MuiPaper-elevation24.MuiDialog-paper.MuiDialog-paperScrollBody.MuiDialog-paperWidthMd.MuiDialog-paperFullWidth.css-l9bevp-MuiPaper-root-MuiDialog-paper'
    ).should('be.visible');

    cy.get(
      '.MuiPaper-root.MuiPaper-elevation.MuiPaper-rounded.MuiPaper-elevation24.MuiDialog-paper.MuiDialog-paperScrollBody.MuiDialog-paperWidthMd.MuiDialog-paperFullWidth.css-l9bevp-MuiPaper-root-MuiDialog-paper button.MuiButtonBase-root.MuiButton-root.MuiButton-contained.MuiButton-containedPrimary.MuiButton-sizeMedium.MuiButton-containedSizeMedium.primary-btn.mt-0.mr-0.mb-0.ml-0.pr-8.pl-8.css-el8hhc-MuiButtonBase-root-MuiButton-root'
    )
      .contains('Save')
      .click();
    cy.wait(20000);

    // click on payment program again to Add Payor / Take a Payment
    cy.get('div')
      .contains('Payment Program', { timeout: 40000 })
      .should('be.visible');
    cy.get('div').contains('Payment Program').click();
    cy.wait(10000);

    cy.get('div')
      .contains('Down Payment', { timeout: 40000 })
      .should('be.visible');
    cy.get('div')
      .contains('Recurring Payment', { timeout: 40000 })
      .should('be.visible');
    cy.wait(5000);
    cy.get('div[test-id="downpay-btn-add-payor"] button')
      .contains('Add Payor', { timeout: 40000 })
      .should('be.visible');
    cy.get('div[test-id="downpay-btn-add-payor"] button').first().click();
    cy.wait(7000);

    // Type data to modal take payment
    cy.get('input[name="amount"]').type('1');
    cy.get(
      'div.MuiGrid-root.MuiGrid-item.MuiGrid-grid-xs-12.mb-2.css-1idn90j-MuiGrid-root div.buttongroup input[id="2"] + label'
    )
      .should('be.visible')
      .click();
    const currentDate = new Date().toString();
    cy.get('input[name="bankName"]').type(`Test Test + ${currentDate}`);
    cy.get('input[name="routingNumber"]').type('110000000');
    cy.get('input[name="accountNumber"]').type('000123456789');
    cy.get('button')
      .contains(new RegExp('^' + 'Pay' + '$', 'g'))
      .last()
      .should('be.disabled');
    cy.get('input[name="retypeAccountNumber"]').type('000123456789');
    cy.get('button')
      .contains(new RegExp('^' + 'Pay' + '$', 'g'))
      .last()
      .should('be.visible');
    cy.wait(5000);
    cy.get('button')
      .contains(new RegExp('^' + 'Pay' + '$', 'g'))
      .last()
      .click();
    cy.wait(20000);

    // Click Payment Program and Add Payment Modal to check the ACH was hidden or not
    cy.get("div").contains("Payment Program").click();

    cy.get('div[test-id="btn-add-payment"] button')
      .contains('Add Payment', { timeout: 40000 })
      .should('be.visible');
    cy.get('div[test-id="btn-add-payment"] button').first().click();
    cy.wait(7000);

    cy.get('div.MuiDialogContent-root > div > div > div:nth-child(10)')
      .contains('Use Existing Payment Method', { timeout: 40000 })
      .should('be.visible');
    cy.get(
      'div.MuiDialogContent-root > div > div > div:nth-child(11) > div > div'
    ).click();
    cy.wait(3000);
    cy.get('div.MuiDialogContent-root > div > div > div:nth-child(12)')
      .contains('Payment Source', { timeout: 40000 })
      .should('be.visible');
    cy.get(
      'div.MuiGrid-root.MuiGrid-item.MuiGrid-grid-xs-12.mb-2.css-1idn90j-MuiGrid-root div.buttongroup input[id="2"] + label'
    ).should('not.exist');
  });

  // Used for v2 take payment modal
  it.skip('Should take downpayment with credit card and set up recurring payments with ACH, convert the IOC, and verify in the patient portal', () => {
    // create patient and ioc
    cy.createPatientAndIoc();
    cy.wait(40000);

    // check Warm Transfer Completed
    cy.get('input[name="isWarmTransferCompleted"]')
      .parent()
      .click()
      .get('ul > li[data-value="Yes"]')
      .click();
    // check the Patient champions and click to start
    cy.get('div')
      .contains('Patient Champions', { timeout: 40000 })
      .should('be.visible') // Ensure it's visible
      .parent()
      .parent()
      .parent()
      .parent('div')
      .within(() => {
        cy.get('button').contains('Start').should('be.visible').click();
      });
    cy.wait(10000);
    cy.get(
      '.MuiPaper-root.MuiPaper-elevation.MuiPaper-rounded.MuiPaper-elevation24.MuiDialog-paper.MuiDialog-paperScrollBody.MuiDialog-paperWidthMd.MuiDialog-paperFullWidth.css-l9bevp-MuiPaper-root-MuiDialog-paper'
    ).should('be.visible');
    cy.get(
      '.MuiPaper-root.MuiPaper-elevation.MuiPaper-rounded.MuiPaper-elevation24.MuiDialog-paper.MuiDialog-paperScrollBody.MuiDialog-paperWidthMd.MuiDialog-paperFullWidth.css-l9bevp-MuiPaper-root-MuiDialog-paper button.MuiButtonBase-root.MuiButton-root.MuiButton-contained.MuiButton-containedPrimary.MuiButton-sizeMedium.MuiButton-containedSizeMedium.primary-btn.mt-0.mr-0.mb-0.ml-0.pr-8.pl-8.css-el8hhc-MuiButtonBase-root-MuiButton-root'
    )
      .contains('Save')
      .click();
    cy.wait(10000);

    // check the payment program and click to start
    cy.get('div')
      .contains('Payment Program', { timeout: 40000 })
      .should('be.visible')
      .parent()
      .parent()
      .parent()
      .parent('div')
      .within(() => {
        cy.get('button').contains('Start').should('be.visible').click();
      });
    cy.wait(20000);
    cy.get(
      '.MuiPaper-root.MuiPaper-elevation.MuiPaper-rounded.MuiPaper-elevation24.MuiDialog-paper.MuiDialog-paperScrollBody.MuiDialog-paperWidthMd.MuiDialog-paperFullWidth.css-l9bevp-MuiPaper-root-MuiDialog-paper'
    ).should('be.visible');
    cy.get(
      '.MuiPaper-root.MuiPaper-elevation.MuiPaper-rounded.MuiPaper-elevation24.MuiDialog-paper.MuiDialog-paperScrollBody.MuiDialog-paperWidthMd.MuiDialog-paperFullWidth.css-l9bevp-MuiPaper-root-MuiDialog-paper button.MuiButtonBase-root.MuiButton-root.MuiButton-contained.MuiButton-containedPrimary.MuiButton-sizeMedium.MuiButton-containedSizeMedium.primary-btn.mt-0.mr-0.mb-0.ml-0.pr-8.pl-8.css-el8hhc-MuiButtonBase-root-MuiButton-root'
    )
      .contains('Save')
      .click();
    cy.wait(10000);

    // click on payment program again to Add Payor / Take a Payment
    cy.get("div").contains("Payment Program").click();
    cy.wait(5000)
    cy.get('div')
      .contains('Down Payment', { timeout: 40000 })
      .should('be.visible');
    cy.get('div')
      .contains('Recurring Payment', { timeout: 40000 })
      .should('be.visible');
    cy.wait(5000);
    cy.get('div[test-id="downpay-btn-add-payor"] button')
      .contains('Add Payor', { timeout: 40000 })
      .should('be.visible');
    cy.get('div[test-id="downpay-btn-add-payor"] button').first().click();
    cy.wait(7000);

    const currentDate = new Date().toString();

    // Type data to modal take fullfil downpayment CC method
    cy.get('input[name="amount"]').type('1111');
    cy.get('input[name="nameOnCard"]').type(`Test test + ${currentDate}`);
    cy.get('button').contains(new RegExp("^" + 'Pay' + "$", "g")).last().should('be.disabled');
    cy.getStripeField({
      iframeSelector: 'iframe[title="Secure card payment input frame"]',
      fieldSelector: 'div.CardNumberField-input-wrapper'
    }, 0)
      .type('4242424242424242')
    cy.getStripeField({
      iframeSelector: 'iframe[title="Secure card payment input frame"]',
      fieldSelector: '[name="exp-date"]'
    }, 0)
      .type('0433')
    cy.getStripeField({
      iframeSelector: 'iframe[title="Secure card payment input frame"]',
      fieldSelector: '[name="cvc"]'
    }, 0)
      .type('422')
    cy.getStripeField({
      iframeSelector: 'iframe[title="Secure card payment input frame"]',
      fieldSelector: '[name="postal"]'
    }, 0)
      .type('42424');
    cy.get('button').contains(new RegExp("^" + 'Pay' + "$", "g")).last().click()
    cy.wait(10000);

    // Type data to modal take recurring payment with ACH method
    cy.get('div').contains('Payment Program').should('be.visible').click();
    cy.wait(5000);
    cy.get('button').contains('Add Payor').should('be.visible').click();
    cy.wait(7000);
    cy.url().then((url: string) => {
      // recurring payment with ACH
      const patientId = url.split('/').pop() ?? 'x1x1x1';
      cy.get('input[name="instanceOfCareId"]')
        .invoke('val')
        .then((value) => {
          const iocId = value?.toString() ?? '';

          cy.intercept('POST', `/patientrecord/patient/${patientId}/encounter/${iocId}/paymentmethod`).as('paymentmethod');

          cy.get('input[name="isPaymentTypeCard"]')
            .parent('div')
            .get('label[for="isPaymentTypeCard-right"]')
            .click();
          cy.get('input[name="payorName"]')
            .parent()
            .click();
          cy.get(`ul > li[data-value="${patientId}"]`)
            .last()
            .click();
          cy.get('input[name="payorName"]').should('have.value', patientId);
          cy.get('div.MuiDialogContent-root > form > div > div:nth-child(9) input')
            .type('01012025');
          cy.get('input[name="bankName"]').type(`Test Test + ${currentDate}`);
          cy.get('input[name="routingNumber"]').type('110000000');
          cy.get('input[name="accountNumber"]').type('000123456789');
          cy.get('button')
            .contains(new RegExp('^' + 'Save' + '$', 'g'))
            .last()
            .should('be.disabled');
          cy.get('input[name="retypeAccountNumber"]').type('000123456789');
          cy.get('button')
            .contains(new RegExp('^' + 'Save' + '$', 'g'))
            .last()
            .should('be.visible');
          cy.get('button')
            .contains(new RegExp('^' + 'Save' + '$', 'g'))
            .last()
            .click();

          cy.wait('@paymentmethod', { timeout: Cypress.config('responseTimeout') * 10 }).then(interception => {
            // convert
            cy.get('div').contains('Payment Program').should('be.visible').click();
            cy.wait(5000);
            cy.get('button').contains('Convert').should('be.visible').click();
            cy.get('div.MuiPaper-root').contains('Missing Convert Requirements').should('not.exist');
            cy.wait(10000);
            const authorization = interception?.request?.headers['authorization'] as string;
            const responseBody = interception?.response?.body;
            expect(interception?.response?.statusCode).to.equal(200);

            const externalPaymentId = responseBody.id

            const patientEnvUrl = Cypress.env('API_URI');
            const apiUrl = `${patientEnvUrl}/patientrecord/patient/${patientId}/encounter/${iocId}/ach-verification`;

            const token = authorization.split(' ')[1];
            cy.request({
              method: 'POST',
              url: apiUrl,
              headers: {
                Authorization: `Bearer ${token}`,
                'x-cog-id': token
              },
              body: {
                paymentMethods: [
                  {
                    "externalPaymentMethodId": "bank_account",
                    "paymentMethodTypeId": 2,
                    "externalPaymentId": externalPaymentId,
                    "achFirstPayment": 0.32,
                    "achSecondPayment": 0.45
                  }
                ]
              },
            }).then((response) => {
              expect(response.status).to.eq(200);
              // Add additional assertions as needed
              cy.reload();
              cy.wait(20000);
              cy.get("button").contains("Instance Of Care").click();

              cy.get("h3").contains('Follow Up Needed - Converted Pending Authorization', { timeout: 40000 })
                .should('be.visible')
            });
          });
        });
    });
  });
});
