import {emptyVob} from '../../../../../src/admissions-advisor/models/vob';
import {
  getSalesforcePatientRecordResponse,
  createAdvisorPatientResponse,
  createPatientResponse,
  createPatientEncounterResponse,
  getSalesforcePatientRecordResponseWithMissingVOB,
  getSalesforcePatientRecordResponseWithMinReqFields,
  getSalesforcePatientRecordResponseWithVOBAndInsurance
} from '../../../fixtures/flows/finAdvisor/launch/vob-prefill/vob-prefill-fixtures';
import {crmInboundErrorMessages} from '../../../../../src/shared/enums';

describe('FinAdvisor Launch Route - VOB Prefill', ()=>{

  describe("No Pre-Existing Finpass/FinAdvisor Records", ()=>{

    /**
     * Flow:
     *  This scenario will take the user to the FinAdvisor VOB tab
     *  after the launch route has loaded
     * */

      const convertDateString = (dateString: string) => {
        const parts = dateString.split('-');
        return`${parts[1]}/${parts[2]}/${parts[0]}`;
      }

      const setupTestAndAssert = (testData: {
        salesforcePatientRecord: Record<string, any>
        advisorPatientRecord: Record<string, any>
        patientRecord: Record<string, any>
        patientEncounterRecord: Record<string, any>
        expectedValues: Record<string, any>
      }) => {
        const {
          salesforcePatientRecord: getSalesforcePatientRecordResponse,
          advisorPatientRecord: createAdvisorPatientResponse,
          patientRecord: createPatientResponse,
          patientEncounterRecord:  createPatientEncounterResponse,
          expectedValues: {
            groupNum,
            policyNum,
            activePolicy,
            policyBeginDate,
            policyEndDate,
            inNetwDeductible,
            inNetwDeductibleRemaining,
            inNetwFamilyDeductible,
            inNetwFamilyDeductibleRemaining,
            inNetwOopIncluded,
            inNetwOopMax,
            inNetwOopMaxRemaining,
            inNetwFamilyOopMax,
            inNetwFamilyOopMaxRemaining,
            ooNetwDeductible,
            ooNetwDeductibleRemaining,
            ooNetwFamilyDeductible,
            ooNetwFamilyDeductibleRemaining,
            ooNetwOopIncluded,
            ooNetwOopMax,
            ooNetwOopMaxRemaining,
            ooNetwFamilyOopMax,
            ooNetwFamilyOopMaxRemaining
          }
        } = testData

        cy.sessionLogin(Cypress.env('USERNAME'), Cypress.env('PASSWORD'));
        cy.visitAdmin('/admissions-advisor/inbound?clientsPatientIOCId=500Db00000HptfcIAC&clientId=100086')

        /**
         * Will use the live VOB/Estimate endpoints instead of mocked version
         * to making things easier to test the mapping of the salesforce
         * VOB/Insurance information to the VOB modal.
         *
         * If we mock out those endpoints, the mocked values will end up
         * getting mapped to the VOB modal, significantly diminishing the
         * effectiveness of the test
         * */
        cy.intercept('GET', '/salesforce/patient-record?clientId=*&leadId=*', getSalesforcePatientRecordResponse).as('getSalesforcePatientRecord')
        cy.intercept('GET', '/patient-encounter/v2/patient/encounter/keys?clientsPatientIOCId=*&clientId=*', []).as('getPatientEncounterKeysWithClientsPatientIOCId')
        cy.intercept('GET', '/patient-encounter/v2/patient/encounter/keys?clientsPatientAccountId=*&clientId=*', []).as('getPatientEncounterKeysWithClientsPatientAccountId')
        cy.intercept('POST', '/patient/v2/advisorpatient', createAdvisorPatientResponse).as('createAdvisorPatient')
        cy.intercept('POST', '/patient/v2/patient', createPatientResponse).as('createPatient')
        // cy.intercept('POST', '/vob/v2/vob', {fixture: 'finAdvisor/launch/vob/createVOBResponse'}).as('createVOB')
        cy.intercept('POST', '/salesforce/event/vob', 'Success').as('createSalesforceVOB')
        // cy.intercept('POST', '/estimation/v2/estimation', {fixture: 'finAdvisor/launch/estimate/createEstimateResponse'}).as('createEstimate')
        // cy.intercept('PUT', '/estimation/v2/estimation/*', {fixture: 'finAdvisor/launch/estimate/updateEstimateResponse'}).as('updateEstimate')
        cy.intercept('POST', '/patient-encounter/v2/patient/encounter?minor_version=1', createPatientEncounterResponse).as('createPatientEncounter')

        //VOB Group Number and Policy Number Assertions
        cy.get('[test-id="finAdvisor-vob-groupNum"]', {timeout: 40000})
        .should('be.visible')
        .should('have.value', groupNum)
        cy.get('[test-id="finAdvisor-vob-policyNum"]')
        .should('be.visible')
        .should('have.value', policyNum)

        if(!getSalesforcePatientRecordResponse.vob?.payer) {
          cy.get('input[name="payer"]').click().get('li[data-option-index="1"]').click();
          cy.get('input[name="plan"]').click().get('li[data-option-index="0"]').click();
        }

        cy.get('[test-id="finAdvisor-open-vob-modal-button"]').should('be.visible').click()

        //VOB Modal Assertions
          // 1. Benefits Information
          cy.get('[test-id="vob-modal-activePolicy-Yes"]').should(activePolicy ? 'be.checked' : 'not.be.checked')
          cy.get('[test-id="vob-modal-activePolicy-No"]').should(!activePolicy ? 'be.checked' : 'not.be.checked')
          cy.contains('label', 'Effective From').siblings('div').find('input').should('have.value',
              policyBeginDate ? convertDateString(policyBeginDate) : `01/01/${new Date().getFullYear()}`)
          cy.contains('label', 'Effective Until').siblings('div').find('input').should('have.value',
              policyEndDate ? convertDateString(policyEndDate) : `12/31/${new Date().getFullYear()}`)
          // 2. In-Network
          cy.get('[test-id="vob-modal-inNetwDeductible"]').should('have.value', inNetwDeductible)
          cy.get('[test-id="vob-modal-inNetwDeductibleRemaining"]').should('have.value', inNetwDeductibleRemaining)
          cy.get('[test-id="vob-modal-inNetwFamilyDeductible"]').should('have.value', inNetwFamilyDeductible)
          cy.get('[test-id="vob-modal-inNetwFamilyDeductibleRemaining"]').should('have.value', inNetwFamilyDeductibleRemaining)
          cy.get('[test-id="vob-modal-inNetwOopIncluded-Yes"]').should( inNetwOopIncluded ? 'be.checked' : 'not.be.checked')
          cy.get('[test-id="vob-modal-inNetwOopIncluded-No"]').should(!inNetwOopIncluded ? 'be.checked' : 'not.be.checked')
          cy.get('[test-id="vob-modal-inNetwOopMax"]').should('have.value', inNetwOopMax)
          cy.get('[test-id="vob-modal-inNetwOopMaxRemaining"]').should('have.value', inNetwOopMaxRemaining)
          cy.get('[test-id="vob-modal-inNetwFamilyOopMax"]').should('have.value', inNetwFamilyOopMax)
          cy.get('[test-id="vob-modal-inNetwFamilyOopMaxRemaining"]').should('have.value', inNetwFamilyOopMaxRemaining)
          // 3. Out-of-Network
          cy.get('[test-id="vob-modal-oon-tab"]').click()
          cy.get('[test-id="vob-modal-ooNetwDeductible"]').should('have.value', ooNetwDeductible)
          cy.get('[test-id="vob-modal-ooNetwDeductibleRemaining"]').should('have.value', ooNetwDeductibleRemaining)
          cy.get('[test-id="vob-modal-ooNetwFamilyDeductible"]').should('have.value', ooNetwFamilyDeductible)
          cy.get('[test-id="vob-modal-ooNetwFamilyDeductibleRemaining"]').should('have.value', ooNetwFamilyDeductibleRemaining)
          cy.get('[test-id="vob-modal-ooNetwOopIncluded-Yes"]').should(ooNetwOopIncluded ? 'be.checked' : 'not.be.checked')
          cy.get('[test-id="vob-modal-ooNetwOopIncluded-No"]').should(!ooNetwOopIncluded ? 'be.checked' : 'not.be.checked')
          cy.get('[test-id="vob-modal-ooNetwOopMax"]').should('have.value', ooNetwOopMax)
          cy.get('[test-id="vob-modal-ooNetwOopMaxRemaining"]').should('have.value', ooNetwOopMaxRemaining)
          cy.get('[test-id="vob-modal-ooNetwFamilyOopMax"]').should('have.value', ooNetwFamilyOopMax)
          cy.get('[test-id="vob-modal-ooNetwFamilyOopMaxRemaining"]').should('have.value', ooNetwFamilyOopMaxRemaining)
      }

      describe("Salesforce Patient Record with full VOB data", ()=>{

        it("prefills the FinAdvisor VOB Modal using Salesforce VOB data", ()=>{

          setupTestAndAssert({
            salesforcePatientRecord: getSalesforcePatientRecordResponse,
            advisorPatientRecord: createAdvisorPatientResponse,
            patientRecord: createPatientResponse,
            patientEncounterRecord: createPatientEncounterResponse,
            expectedValues: {
              groupNum: getSalesforcePatientRecordResponse.vob.groupNum,
              policyNum: getSalesforcePatientRecordResponse.vob.policyNum,
              activePolicy: getSalesforcePatientRecordResponse.vob.activePolicy,
              policyBeginDate: getSalesforcePatientRecordResponse.vob.policyBeginDate,
              policyEndDate: getSalesforcePatientRecordResponse.vob.policyEndDate,
              inNetwDeductible: getSalesforcePatientRecordResponse.vob.inNetwDeductible,
              inNetwDeductibleRemaining: getSalesforcePatientRecordResponse.vob.inNetwDeductibleRemaining,
              inNetwFamilyDeductible: getSalesforcePatientRecordResponse.vob.inNetwFamilyDeductible,
              inNetwFamilyDeductibleRemaining: getSalesforcePatientRecordResponse.vob.inNetwFamilyDeductibleRemaining,
              inNetwOopIncluded: getSalesforcePatientRecordResponse.vob.inNetwOopIncluded,
              inNetwOopMax: getSalesforcePatientRecordResponse.vob.inNetwOopMax,
              inNetwOopMaxRemaining: getSalesforcePatientRecordResponse.vob.inNetwOopMaxRemaining,
              inNetwFamilyOopMax: getSalesforcePatientRecordResponse.vob.inNetwFamilyOopMax,
              inNetwFamilyOopMaxRemaining: getSalesforcePatientRecordResponse.vob.inNetwFamilyOopMaxRemaining,
              ooNetwDeductible: getSalesforcePatientRecordResponse.vob.ooNetwDeductible,
              ooNetwDeductibleRemaining: getSalesforcePatientRecordResponse.vob.ooNetwDeductibleRemaining,
              ooNetwFamilyDeductible: getSalesforcePatientRecordResponse.vob.ooNetwFamilyDeductible,
              ooNetwFamilyDeductibleRemaining: getSalesforcePatientRecordResponse.vob.ooNetwFamilyDeductibleRemaining,
              ooNetwOopIncluded: getSalesforcePatientRecordResponse.vob.ooNetwOopIncluded,
              ooNetwOopMax: getSalesforcePatientRecordResponse.vob.ooNetwOopMax,
              ooNetwOopMaxRemaining: getSalesforcePatientRecordResponse.vob.ooNetwOopMaxRemaining,
              ooNetwFamilyOopMax: getSalesforcePatientRecordResponse.vob.ooNetwFamilyOopMax,
              ooNetwFamilyOopMaxRemaining: getSalesforcePatientRecordResponse.vob.ooNetwFamilyOopMaxRemaining
            }
          })

        })
      })

      describe("Salesforce Patient Record with no VOB and full insurance data", ()=>{

        it("Prefills the FinAdvisor VOB Modal using the Salesforce insurance data ", ()=>{

          setupTestAndAssert({
            salesforcePatientRecord: getSalesforcePatientRecordResponseWithMissingVOB,
            advisorPatientRecord: createAdvisorPatientResponse,
            patientRecord: createPatientResponse,
            patientEncounterRecord: createPatientEncounterResponse,
            expectedValues: {
              groupNum: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].groupNumber,
              policyNum: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].policyNumber,
              activePolicy: emptyVob.activePolicy,
              policyBeginDate: emptyVob.policyBeginDate,
              policyEndDate: emptyVob.policyEndDate,
              inNetwDeductible: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].INNDeductibleAmt,
              inNetwDeductibleRemaining: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].INNRemDeductibleAmt,
              inNetwFamilyDeductible: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].INNFamilyDeductibleAmt,
              inNetwFamilyDeductibleRemaining: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].INNFamilyRemDeductibleAmt,
              inNetwOopIncluded: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].INNDeductibleIncInOOPMaxFl,
              inNetwOopMax: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].INNOOPMaxAmt,
              inNetwOopMaxRemaining: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].INNRemainingOOPMaxAmt,
              inNetwFamilyOopMax: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].INNFamilyOOPMaxAmt,
              inNetwFamilyOopMaxRemaining: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].INNFamilyRemainingOOPMaxAmt,
              ooNetwDeductible: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].OONDeductibleAmt,
              ooNetwDeductibleRemaining: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].OONRemDeductibleAmt,
              ooNetwFamilyDeductible: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].OONFamilyDeductibleAmt,
              ooNetwFamilyDeductibleRemaining: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].OONFamilyRemDeductibleAmt,
              ooNetwOopIncluded: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].OONDeductibleIncInOOPMaxFl,
              ooNetwOopMax: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].OONOOPMaxAmt,
              ooNetwOopMaxRemaining: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].OONRemainingOOPMaxAmt,
              ooNetwFamilyOopMax: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].OONFamilyOOPMaxAmt,
              ooNetwFamilyOopMaxRemaining: getSalesforcePatientRecordResponseWithMissingVOB.patientInsurance[0].OONFamilyRemainingOOPMaxAmt
            }
          })
        })
      })

      describe("Salesforce Patient Record with minimum required fields (no VOB or insurance data)", ()=>{

        it("Does not prefil VOB with any information (defaults to empty vob)", ()=>{

          setupTestAndAssert({
            salesforcePatientRecord: getSalesforcePatientRecordResponseWithMinReqFields,
            advisorPatientRecord: createAdvisorPatientResponse,
            patientRecord: createPatientResponse,
            patientEncounterRecord: createPatientEncounterResponse,
            expectedValues: {
              groupNum: emptyVob.groupNum,
              policyNum: emptyVob.policyNum,
              activePolicy: emptyVob.activePolicy,
              policyBeginDate: emptyVob.policyBeginDate,
              policyEndDate: emptyVob.policyEndDate,
              inNetwDeductible: "",
              inNetwDeductibleRemaining: "",
              inNetwFamilyDeductible: "",
              inNetwFamilyDeductibleRemaining: "",
              inNetwOopIncluded: emptyVob.inNetwOopIncluded,
              inNetwOopMax: "",
              inNetwOopMaxRemaining: "",
              inNetwFamilyOopMax: "",
              inNetwFamilyOopMaxRemaining: "",
              ooNetwDeductible: "",
              ooNetwDeductibleRemaining: "",
              ooNetwFamilyDeductible: "",
              ooNetwFamilyDeductibleRemaining: "",
              ooNetwOopIncluded: emptyVob.ooNetwOopIncluded,
              ooNetwOopMax: "",
              ooNetwOopMaxRemaining: "",
              ooNetwFamilyOopMax: "",
              ooNetwFamilyOopMaxRemaining: "" 
            }
          })
        })
      })

      describe("Salesforce Patient Record with VOB and insurance data", ()=>{

        it("Prefills VOB with vob and insurance data", ()=>{

          setupTestAndAssert({
            salesforcePatientRecord: getSalesforcePatientRecordResponseWithVOBAndInsurance,
            advisorPatientRecord: createAdvisorPatientResponse,
            patientRecord: createPatientResponse,
            patientEncounterRecord: createPatientEncounterResponse,
            expectedValues: {
              groupNum: getSalesforcePatientRecordResponseWithVOBAndInsurance.patientInsurance[0].groupNumber,
              policyNum: getSalesforcePatientRecordResponseWithVOBAndInsurance.vob.policyNum,
              activePolicy: emptyVob.activePolicy,
              policyBeginDate: emptyVob.policyBeginDate,
              policyEndDate: emptyVob.policyEndDate,
              inNetwDeductible: getSalesforcePatientRecordResponseWithVOBAndInsurance.patientInsurance[0].INNDeductibleAmt,
              inNetwDeductibleRemaining: getSalesforcePatientRecordResponseWithVOBAndInsurance.patientInsurance[0].INNFamilyDeductibleAmt,
              inNetwFamilyDeductible: getSalesforcePatientRecordResponseWithVOBAndInsurance.patientInsurance[0].INNFamilyDeductibleAmt,
              inNetwFamilyDeductibleRemaining: getSalesforcePatientRecordResponseWithVOBAndInsurance.patientInsurance[0].INNFamilyRemDeductibleAmt,
              inNetwOopIncluded: getSalesforcePatientRecordResponseWithVOBAndInsurance.patientInsurance[0].INNDeductibleIncInOOPMaxFl,
              inNetwOopMax: getSalesforcePatientRecordResponseWithVOBAndInsurance.patientInsurance[0].INNOOPMaxAmt,
              inNetwOopMaxRemaining: getSalesforcePatientRecordResponseWithVOBAndInsurance.patientInsurance[0].INNRemainingOOPMaxAmt,
              inNetwFamilyOopMax: getSalesforcePatientRecordResponseWithVOBAndInsurance.patientInsurance[0].INNFamilyOOPMaxAmt,
              inNetwFamilyOopMaxRemaining: getSalesforcePatientRecordResponseWithVOBAndInsurance.patientInsurance[0].INNFamilyRemainingOOPMaxAmt,
              ooNetwDeductible: getSalesforcePatientRecordResponseWithVOBAndInsurance.vob.ooNetwDeductible,
              ooNetwDeductibleRemaining: getSalesforcePatientRecordResponseWithVOBAndInsurance.vob.ooNetwDeductibleRemaining,
              ooNetwFamilyDeductible: getSalesforcePatientRecordResponseWithVOBAndInsurance.vob.ooNetwFamilyDeductible,
              ooNetwFamilyDeductibleRemaining: getSalesforcePatientRecordResponseWithVOBAndInsurance.vob.ooNetwFamilyDeductibleRemaining,
              ooNetwOopIncluded: getSalesforcePatientRecordResponseWithVOBAndInsurance.vob.ooNetwOopIncluded,
              ooNetwOopMax: getSalesforcePatientRecordResponseWithVOBAndInsurance.vob.ooNetwOopMax,
              ooNetwOopMaxRemaining: getSalesforcePatientRecordResponseWithVOBAndInsurance.vob.ooNetwOopMaxRemaining,
              ooNetwFamilyOopMax: getSalesforcePatientRecordResponseWithVOBAndInsurance.vob.ooNetwFamilyOopMax,
              ooNetwFamilyOopMaxRemaining: getSalesforcePatientRecordResponseWithVOBAndInsurance.vob.ooNetwFamilyOopMaxRemaining
            }
          })
        })
      })

      describe("Empty Salesforce Patient Record", ()=>{

        it("Displays appropriate error message for the user", ()=>{

          cy.sessionLogin(Cypress.env('USERNAME'), Cypress.env('PASSWORD'));
          cy.visitAdmin('/admissions-advisor/inbound?clientsPatientIOCId=500Db00000HptfcIAC&clientId=100086')
          cy.intercept('GET', '/salesforce/patient-record?clientId=*&leadId=*', {}).as('getSalesforcePatientRecord')

          cy.get('[test-id="finAdvisor-vob-groupNum"]', {timeout: 40000})
          .should('be.visible')

          cy.contains(crmInboundErrorMessages.misconfigured)

        })

      })

    })
})