describe("Risk Assessment", () => {
  describe("Pre existing estimate", () => {
    describe("Happy Path", () => {

        const navigateToRiskAssessmentTab = () => {
            cy.sessionLogin(Cypress.env('USERNAME'), Cypress.env('PASSWORD'));
            cy.visitAdmin('/admissions-advisor')
    
            cy.get('h6', { timeout: 10000 }).contains("Verification of Benefits").should('be.visible')

            cy.get('button').contains("Search Patient").click()
            
            cy.get('h2', { timeout: 10000 }).contains("Search for Patient").should('be.visible')

            cy.get('input[name="patientSearch"]').type('"Cypress Pants"')

            cy.get('tr', { timeout: 10000 }).contains("Cypress Pants").should('be.visible')

            cy.get('[test-id="9945-patient-open"]').click()

            cy.get('[test-id="6402-estimate-select"]').click()

            cy.get('h6', { timeout: 20000 }).contains("Estimator Details").should('be.visible')

            cy.get('button').contains('Admissions Risk Assessment').click()
        }

        const assertValueOfTestId = (testId: string, value: string) => {
            cy.get(`[test-id="${testId}"]`).should("have.text", value)
        }

        it("Should start with risk assessment button disabled", () => {
            navigateToRiskAssessmentTab();

            cy.get('button').contains("Run Assessment").should('be.disabled')
        })

        describe("Census considerations", () => {

            it("Should calculate risk assessment In Network 20% census Risk Class 2", () => {
                cy.intercept('GET', '/clients/v2/facility/*/referral-source').as('fetchReferralSource')

                navigateToRiskAssessmentTab();

                cy.wait("@fetchReferralSource")

                cy.get('[test-id="facility-census"]').type("20", { force: true } )

                cy.get('input[name="referralSource"]').parent().click();
                cy.get('ul > li[data-value=40]').click() // facility level test referral source

                cy.get('input[name="riskClass"]').parent().click()
                cy.get('ul > li[data-value=2]').click() // in network high pfr

                cy.get('button').contains("Run Assessment").should('be.enabled').click()

                cy.get('[test-id="days-to-reimbursement-selected"]', { timeout: 10000 }).should("have.text", "3")

                assertValueOfTestId("admit-status", "Fast Track Admit")

                assertValueOfTestId("days-to-reimbursement-selected-hre", "3")

                assertValueOfTestId("ama-risk-selected", "Low Risk")
                assertValueOfTestId("ama-risk-selected-hre", "Low Risk")

                assertValueOfTestId("pfr-percent-selected", "26%")
                assertValueOfTestId("pfr-percent-selected-hre", "26%")

                assertValueOfTestId("pfr-concentration-selected", "Medium Risk")
                assertValueOfTestId("pfr-concentration-selected-hre", "Medium Risk")

                assertValueOfTestId("adjusted-charges-selected", "$12,695.00")
                assertValueOfTestId("adjusted-charges-selected-hre", "$12,695.00")

                assertValueOfTestId("eiv-selected", "$9,356.00")
                assertValueOfTestId("eiv-selected-hre", "$9,356.00")

                assertValueOfTestId("eiv-deficiency-selected", "$13,644.00")
                assertValueOfTestId("eiv-deficiency-selected-hre", "$13,644.00")

                assertValueOfTestId("pfr-selected", "$3,339.00")
                assertValueOfTestId("pfr-selected-hre", "$3,339.00")
                
                assertValueOfTestId("net-patient-revenue-selected", "$9,782.00")
                assertValueOfTestId("net-patient-revenue-selected-hre", "$8,446.00")

                assertValueOfTestId("patient-episode-margin-selected", "63%")
                assertValueOfTestId("patient-episode-margin-selected-hre", "52%")

                assertValueOfTestId("profitability-risk-selected", "Low Risk")
                assertValueOfTestId("profitability-risk-selected-hre", "Low Risk")

                assertValueOfTestId("variable-cost-percent-selected", "1469%")
                assertValueOfTestId("variable-cost-percent-selected-hre", "1268%")

                assertValueOfTestId("variable-cost-amount-selected", "$666.00")
                assertValueOfTestId("variable-cost-amount-selected-hre", "$666.00")

                assertValueOfTestId("minimum-down-payment-selected", "$0.00")
                assertValueOfTestId("minimum-down-payment-selected-hre", "$0.00")

                assertValueOfTestId("revenue-estimate-selected", "$2,100.00")
                assertValueOfTestId("revenue-estimate-selected-hre", "$2,100.00")

                assertValueOfTestId("referral-source-risk-selected", "Low Risk")
                assertValueOfTestId("referral-source-risk-selected-hre", "Low Risk")
            })

            it("Should calculate risk assessment In Network 50% census Risk Class 2", () => {
                cy.intercept('GET', '/clients/v2/facility/*/referral-source').as('fetchReferralSource')

                navigateToRiskAssessmentTab();

                cy.wait("@fetchReferralSource")

                cy.get('[test-id="facility-census"]').type("50", { force: true } )

                cy.get('input[name="referralSource"]').parent().click();
                cy.get('ul > li[data-value=40]').click() // facility level test referral source

                cy.get('input[name="riskClass"]').parent().click()
                cy.get('ul > li[data-value=2]').click() // in network high pfr

                cy.get('button').contains("Run Assessment").should('be.enabled').click()

                cy.get('[test-id="days-to-reimbursement-selected"]', { timeout: 10000 }).should("have.text", "3")

                assertValueOfTestId("admit-status", "Fast Track Admit")

                assertValueOfTestId("days-to-reimbursement-selected-hre", "3")

                assertValueOfTestId("ama-risk-selected", "Low Risk")
                assertValueOfTestId("ama-risk-selected-hre", "Low Risk")

                assertValueOfTestId("pfr-percent-selected", "26%")
                assertValueOfTestId("pfr-percent-selected-hre", "26%")

                assertValueOfTestId("pfr-concentration-selected", "Medium Risk")
                assertValueOfTestId("pfr-concentration-selected-hre", "Medium Risk")

                assertValueOfTestId("adjusted-charges-selected", "$12,695.00")
                assertValueOfTestId("adjusted-charges-selected-hre", "$12,695.00")

                assertValueOfTestId("eiv-selected", "$9,356.00")
                assertValueOfTestId("eiv-selected-hre", "$9,356.00")

                assertValueOfTestId("eiv-deficiency-selected", "$13,644.00")
                assertValueOfTestId("eiv-deficiency-selected-hre", "$13,644.00")

                assertValueOfTestId("pfr-selected", "$3,339.00")
                assertValueOfTestId("pfr-selected-hre", "$3,339.00")
                
                assertValueOfTestId("net-patient-revenue-selected", "$9,782.00")
                assertValueOfTestId("net-patient-revenue-selected-hre", "$8,446.00")

                assertValueOfTestId("patient-episode-margin-selected", "68%")
                assertValueOfTestId("patient-episode-margin-selected-hre", "58%")

                assertValueOfTestId("profitability-risk-selected", "Low Risk")
                assertValueOfTestId("profitability-risk-selected-hre", "Low Risk")

                assertValueOfTestId("variable-cost-percent-selected", "1469%")
                assertValueOfTestId("variable-cost-percent-selected-hre", "1268%")

                assertValueOfTestId("variable-cost-amount-selected", "$666.00")
                assertValueOfTestId("variable-cost-amount-selected-hre", "$666.00")

                assertValueOfTestId("minimum-down-payment-selected", "$0.00")
                assertValueOfTestId("minimum-down-payment-selected-hre", "$0.00")

                assertValueOfTestId("revenue-estimate-selected", "$2,100.00")
                assertValueOfTestId("revenue-estimate-selected-hre", "$2,100.00")

                assertValueOfTestId("referral-source-risk-selected", "Low Risk")
                assertValueOfTestId("referral-source-risk-selected-hre", "Low Risk")
            })

            it("Should calculate risk assessment In Network 80% census Risk Class 2", () => {
                cy.intercept('GET', '/clients/v2/facility/*/referral-source').as('fetchReferralSource')

                navigateToRiskAssessmentTab();

                cy.wait("@fetchReferralSource")

                cy.get('[test-id="facility-census"]').type("80", { force: true } )

                cy.get('input[name="referralSource"]').parent().click();
                cy.get('ul > li[data-value=40]').click() // facility level test referral source

                cy.get('input[name="riskClass"]').parent().click()
                cy.get('ul > li[data-value=2]').click() // in network high pfr

                cy.get('button').contains("Run Assessment").should('be.enabled').click()

                cy.get('[test-id="days-to-reimbursement-selected"]', { timeout: 10000 }).should("have.text", "3")

                assertValueOfTestId("admit-status", "Fast Track Admit")

                assertValueOfTestId("days-to-reimbursement-selected-hre", "3")

                assertValueOfTestId("ama-risk-selected", "Low Risk")
                assertValueOfTestId("ama-risk-selected-hre", "Low Risk")

                assertValueOfTestId("pfr-percent-selected", "26%")
                assertValueOfTestId("pfr-percent-selected-hre", "26%")

                assertValueOfTestId("pfr-concentration-selected", "Medium Risk")
                assertValueOfTestId("pfr-concentration-selected-hre", "Medium Risk")

                assertValueOfTestId("adjusted-charges-selected", "$12,695.00")
                assertValueOfTestId("adjusted-charges-selected-hre", "$12,695.00")

                assertValueOfTestId("eiv-selected", "$9,356.00")
                assertValueOfTestId("eiv-selected-hre", "$9,356.00")

                assertValueOfTestId("eiv-deficiency-selected", "$13,644.00")
                assertValueOfTestId("eiv-deficiency-selected-hre", "$13,644.00")

                assertValueOfTestId("pfr-selected", "$3,339.00")
                assertValueOfTestId("pfr-selected-hre", "$3,339.00")
                
                assertValueOfTestId("net-patient-revenue-selected", "$9,782.00")
                assertValueOfTestId("net-patient-revenue-selected-hre", "$8,446.00")

                assertValueOfTestId("patient-episode-margin-selected", "70%")
                assertValueOfTestId("patient-episode-margin-selected-hre", "59%")

                assertValueOfTestId("profitability-risk-selected", "Low Risk")
                assertValueOfTestId("profitability-risk-selected-hre", "Low Risk")

                assertValueOfTestId("variable-cost-percent-selected", "1469%")
                assertValueOfTestId("variable-cost-percent-selected-hre", "1268%")

                assertValueOfTestId("variable-cost-amount-selected", "$666.00")
                assertValueOfTestId("variable-cost-amount-selected-hre", "$666.00")

                assertValueOfTestId("minimum-down-payment-selected", "$0.00")
                assertValueOfTestId("minimum-down-payment-selected-hre", "$0.00")

                assertValueOfTestId("revenue-estimate-selected", "$2,100.00")
                assertValueOfTestId("revenue-estimate-selected-hre", "$2,100.00")

                assertValueOfTestId("referral-source-risk-selected", "Low Risk")
                assertValueOfTestId("referral-source-risk-selected-hre", "Low Risk") 
            })
        })

        describe("Payer Risk considerations", () => {
            // vob for this patient has 0 for out of network insurance information
            it("Should calculate risk assessment Out of Network 50% census Risk Class 6", () => {
                cy.intercept('GET', '/clients/v2/facility/*/referral-source').as('fetchReferralSource')

                navigateToRiskAssessmentTab();

                cy.wait("@fetchReferralSource")

                cy.get('[test-id="facility-census"]').type("50", { force: true } )

                cy.get('input[name="payorRisk"]').parent().click()
                cy.get('ul > li[data-value=2]').click() // Out of Network

                cy.get('input[name="referralSource"]').parent().click();
                cy.get('ul > li[data-value=40]').click() // facility level test referral source

                cy.get('input[name="riskClass"]').parent().click()
                cy.get('ul > li[data-value=6]').click() // out of network high pfr

                cy.get('button').contains("Run Assessment").should('be.enabled').click()

                cy.get('[test-id="days-to-reimbursement-selected"]', { timeout: 10000 }).should("have.text", "0")

                assertValueOfTestId("admit-status", "Fast Track Admit")

                assertValueOfTestId("days-to-reimbursement-selected-hre", "0")

                assertValueOfTestId("ama-risk-selected", "Low Risk")
                assertValueOfTestId("ama-risk-selected-hre", "Low Risk")

                assertValueOfTestId("pfr-percent-selected", "0%")
                assertValueOfTestId("pfr-percent-selected-hre", "0%")

                assertValueOfTestId("pfr-concentration-selected", "Low Risk")
                assertValueOfTestId("pfr-concentration-selected-hre", "Low Risk")

                assertValueOfTestId("adjusted-charges-selected", "$12,695.00")
                assertValueOfTestId("adjusted-charges-selected-hre", "$12,695.00")

                assertValueOfTestId("eiv-selected", "$12,695.00")
                assertValueOfTestId("eiv-selected-hre", "$12,695.00")

                assertValueOfTestId("eiv-deficiency-selected", "$10,305.00")
                assertValueOfTestId("eiv-deficiency-selected-hre", "$10,305.00")

                assertValueOfTestId("pfr-selected", "$0.00")
                assertValueOfTestId("pfr-selected-hre", "$0.00")
                
                assertValueOfTestId("net-patient-revenue-selected", "$9,648.00")
                assertValueOfTestId("net-patient-revenue-selected-hre", "$9,648.00")

                assertValueOfTestId("patient-episode-margin-selected", "67%")
                assertValueOfTestId("patient-episode-margin-selected-hre", "67%")

                assertValueOfTestId("profitability-risk-selected", "Low Risk")
                assertValueOfTestId("profitability-risk-selected-hre", "Low Risk")

                assertValueOfTestId("variable-cost-percent-selected", "1449%")
                assertValueOfTestId("variable-cost-percent-selected-hre", "1449%")

                assertValueOfTestId("variable-cost-amount-selected", "$666.00")
                assertValueOfTestId("variable-cost-amount-selected-hre", "$666.00")

                assertValueOfTestId("minimum-down-payment-selected", "$0.00")
                assertValueOfTestId("minimum-down-payment-selected-hre", "$0.00")

                assertValueOfTestId("revenue-estimate-selected", "$2,100.00")
                assertValueOfTestId("revenue-estimate-selected-hre", "$2,100.00")

                assertValueOfTestId("referral-source-risk-selected", "Low Risk")
                assertValueOfTestId("referral-source-risk-selected-hre", "Low Risk")
            })

            it("Should calculate risk assessment Self Pay 50% census Risk Class 3", () => {
                cy.intercept('GET', '/clients/v2/facility/*/referral-source').as('fetchReferralSource')

                navigateToRiskAssessmentTab();

                cy.wait("@fetchReferralSource")

                cy.get('[test-id="facility-census"]').type("50", { force: true } )

                cy.get('input[name="payorRisk"]').parent().click()
                cy.get('ul > li[data-value=3]').click() // Out of Network

                cy.get('input[name="referralSource"]').parent().click();
                cy.get('ul > li[data-value=40]').click() // facility level test referral source

                cy.get('input[name="riskClass"]').parent().click()
                cy.get('ul > li[data-value=3]').click() // out of network high pfr

                cy.get('button').contains("Run Assessment").should('be.enabled').click()

                cy.get('[test-id="days-to-reimbursement-selected"]', { timeout: 10000 }).should("have.text", "0")

                assertValueOfTestId("admit-status", "Admit")

                assertValueOfTestId("days-to-reimbursement-selected-hre", "0")

                assertValueOfTestId("ama-risk-selected", "Low Risk")
                assertValueOfTestId("ama-risk-selected-hre", "Low Risk")

                assertValueOfTestId("pfr-percent-selected", "100%")
                assertValueOfTestId("pfr-percent-selected-hre", "100%")

                assertValueOfTestId("pfr-concentration-selected", "High Risk")
                assertValueOfTestId("pfr-concentration-selected-hre", "High Risk")

                assertValueOfTestId("adjusted-charges-selected", "$12,695.00")
                assertValueOfTestId("adjusted-charges-selected-hre", "$12,695.00")

                assertValueOfTestId("eiv-selected", "$0.00")
                assertValueOfTestId("eiv-selected-hre", "$0.00")

                assertValueOfTestId("eiv-deficiency-selected", "$23,000.00")
                assertValueOfTestId("eiv-deficiency-selected-hre", "$23,000.00")

                assertValueOfTestId("pfr-selected", "$12,695.00")
                assertValueOfTestId("pfr-selected-hre", "$12,695.00")
                
                assertValueOfTestId("net-patient-revenue-selected", "$2,539.00")
                assertValueOfTestId("net-patient-revenue-selected-hre", "$6,348.00")

                assertValueOfTestId("patient-episode-margin-selected", "11%")
                assertValueOfTestId("patient-episode-margin-selected-hre", "41%")

                assertValueOfTestId("profitability-risk-selected", "Medium Risk")
                assertValueOfTestId("profitability-risk-selected-hre", "Low Risk")

                assertValueOfTestId("variable-cost-percent-selected", "381%")
                assertValueOfTestId("variable-cost-percent-selected-hre", "953%")

                assertValueOfTestId("variable-cost-amount-selected", "$666.00")
                assertValueOfTestId("variable-cost-amount-selected-hre", "$666.00")

                assertValueOfTestId("minimum-down-payment-selected", "$0.00")
                assertValueOfTestId("minimum-down-payment-selected-hre", "$0.00")

                assertValueOfTestId("revenue-estimate-selected", "$2,100.00")
                assertValueOfTestId("revenue-estimate-selected-hre", "$2,100.00")

                assertValueOfTestId("referral-source-risk-selected", "Low Risk")
                assertValueOfTestId("referral-source-risk-selected-hre", "Low Risk")
            })

        })
    })
  })  
})