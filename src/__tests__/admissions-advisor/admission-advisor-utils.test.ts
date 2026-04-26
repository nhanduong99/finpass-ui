
import {admissionsAdvisorUtils} from '../../admissions-advisor/utils/admission-advisor-utils';
import { vobClassificationsMock, allVobClassifications } from 'src/mock-data/vobvobClassificationsMock';
import _ from 'lodash/fp';

const vobToMapTo = {
  isValid: true,
  selfPay: true,
  digitalVerificationMethod: false,
  client: {
    clientId: 12345,
    clientName: 'test client',
    clientList: [],
  },
  facility: {
    facilityId: 12345,
    facilityName: 'test facility',
    facilityList: [],
  },
  payer: {
    payorId: 12345,
    payorName: 'payorName',
    payorCode: 'payorCode',
    inNetwork: true,
    payersList: [],
  },
  plan: {
    payorPlanId: 12345,
    planName: 'planName',
    planCode: 'planCode',
    facilityPlanId: 12345,
    pdrRate: 1,
    losDays: 1,
    payersPlanList: [],
  },
  groupNum: 'groupNum',
  policyNum: 'policyNum',
  liveVOB: true,
  activePolicy: false,
  policyBeginDate: "2023-01-01",
  policyEndDate: "2023-12-31",
  inNetwDeductible: 1,
  inNetwDeductibleRemaining: 1,
  inNetwFamilyDeductible: 1,
  inNetwFamilyDeductibleRemaining: 1,
  inNetwOopIncluded: false,
  inNetwOopMax: 1,
  inNetwOopMaxRemaining: 1,
  inNetwFamilyOopMax: 1,
  inNetwFamilyOopMaxRemaining: 1,
  inNetwVobClassifications: [{
    classificationName: "Substance Abuse Facility - Inpatient",
    coInsurance: 5,
    coPay: 5,
    copayType: "no",
    maxDays: 15,
    selectedClassification: undefined,
	  coPaySelection: "n",
  }],
  ooNetwDeductible: 1,
  ooNetwDeductibleRemaining: 1,
  ooNetwFamilyDeductible: 1,
  ooNetwFamilyDeductibleRemaining: 1,
  ooNetwOopIncluded: false,
  ooNetwOopMax: 1,
  ooNetwOopMaxRemaining: 1,
  ooNetwFamilyOopMax: 1,
  ooNetwFamilyOopMaxRemaining: 1,
  ooNetwVobClassifications: [{
    classificationName: "Substance Abuse Facility - Inpatient",
    coInsurance: 5,
    coPay: 5,
    copayType: "no",
    maxDays: 15,
    selectedClassification: undefined,
	  coPaySelection: "n",
  }],
  vobId: 12345,
  employer: {
    employerId: 1,
    employerName: 'employerName'
  },
}

const ptRecordVOB = {

  inNetwDeductible: 2,
  inNetwDeductibleRemaining: 2,
  inNetwFamilyDeductible: 2,
  inNetwFamilyDeductibleRemaining: 2,
  inNetwOopIncluded: true,
  inNetwFamilyOopMax: 2,
  inNetwFamilyOopMaxRemaining: 2,
  inNetwOopMax: 2,
  inNetwOopMaxRemaining: 2,
  ooNetwDeductible: 2,
  ooNetwDeductibleRemaining: 2,
  ooNetwFamilyDeductibleRemaining: 2,
  ooNetwOopIncluded: true,
  ooNetwOopMax: 2,
  ooNetwOopMaxRemaining: 2,
  ooNetwFamilyOopMax: 2,
  ooNetwFamilyOopMaxRemaining: 2,
  policyNum: "1234",
  groupNum: "1234",
  activePolicy: true,
  policyBeginDate: "2024-01-01",
  policyEndDate: "2024-12-31",

  ooNetwFamilyDeductible: 2,
  digitalVerificationMethod: false,
  payer: {
    payerName: "Aetna",
    inNetwork: false
  },
  plan: {},
  inNetwVobClassifications: [
    {
      classificationName: "Substance Abuse Facility - Inpatient",
      coInsurance: 5,
      coPay: 5,
      copayType: "no",
      maxDays: 15,
      selectedClassification: undefined,
      coPaySelection: "n",
    }
  ],
  ooNetwVobClassifications: [
    {
      classificationName: "Substance Abuse Facility - Inpatient",
      coInsurance: 5,
      coPay: 5,
      copayType: "no",
      maxDays: 15,
      selectedClassification: undefined,
      coPaySelection: "n",
    }
  ],
  comments: [
    {
      comment: "VOB Approved?: undefined\n Payor: undefined Payor Code: undefined\n Co-pays: undefined Co-insurance: undefined\n Copay Info: undefined\n Coverage Network: undefined"
    }
  ]
}

const ptRecordInsurance = {
  groupNumber: "8911",
  insuranceCompanyName: "Golden Shield",
  insurancePlanName: "Platinum Plan",
  isInNetwork: true,
  policyNumber: "8911",
  OONRemainingOOPMaxAmt: 3,
  OONRemDeductibleAmt: 3,
  OONDeductibleAmt: 3,
  OONDeductibleIncInOOPMaxFl: true,
  OONFamilyDeductibleAmt: 3,
  OONFamilyOOPMaxAmt: 3,
  OONFamilyRemainingOOPMaxAmt: 3,
  OONFamilyRemDeductibleAmt: 3,
  OONOOPMaxAmt: 3,
  INNRemainingOOPMaxAmt: 3,
  INNRemDeductibleAmt: 3,
  INNDeductibleAmt: 3,
  INNDeductibleIncInOOPMaxFl: true,
  INNFamilyDeductibleAmt: 3,
  INNFamilyOOPMaxAmt: 3,
  INNFamilyRemainingOOPMaxAmt: 3,
  INNFamilyRemDeductibleAmt: 3,
  INNOOPMaxAmt: 3
}

const expectedMatchedClassificationResult = [
  {
      classificationName: "Substance Abuse Facility - Inpatient",
      copayType: "no",
      coPay: 5,
      coInsurance: 5,
      maxDays: 15,
      coPaySelection: "n",
      selectedClassification: {
          vobClassificationId: 1,
          vobClassificationName: "Substance Abuse Facility - Inpatient",
          vobClassificationDesc: "Substance Abuse Facility - Inpatient",
          ormVersion: 0,
          createUserId: "finpay",
          createDt: "2023-02-16T00:00:00.000Z",
          lastUpdateUserId: "finpay",
          lastUpdateDt: "2023-02-16T00:00:00.000Z",
          isInpatient: true
      }
  }
];

describe("admissionsAdvisorUtils", ()=>{

    describe.each([
      {
        testCase: "maps only ptRecordVOB properties to the VOB object if all of the required ptRecordVOB properties exist",
        vobToMapTo: _.cloneDeep(vobToMapTo),
        ptRecordVOB: _.cloneDeep(ptRecordVOB),
        ptRecordInsurance: _.cloneDeep(ptRecordInsurance),
        expectedResult: {
          ...vobToMapTo,
          //mapped properties
          inNetwDeductible: ptRecordVOB.inNetwDeductible,
          inNetwDeductibleRemaining: ptRecordVOB.inNetwDeductibleRemaining,
          inNetwFamilyDeductible: ptRecordVOB.inNetwFamilyDeductible,
          inNetwFamilyDeductibleRemaining: ptRecordVOB.inNetwFamilyDeductibleRemaining,
          inNetwOopIncluded: ptRecordVOB.inNetwOopIncluded,
          inNetwFamilyOopMax: ptRecordVOB.inNetwFamilyOopMax,
          inNetwFamilyOopMaxRemaining: ptRecordVOB.inNetwFamilyOopMaxRemaining,
          inNetwOopMax: ptRecordVOB.inNetwOopMax,
          inNetwOopMaxRemaining: ptRecordVOB.inNetwOopMaxRemaining,
          ooNetwDeductible: ptRecordVOB.ooNetwDeductible,
          ooNetwDeductibleRemaining: ptRecordVOB.ooNetwDeductibleRemaining,
          ooNetwFamilyDeductible: ptRecordVOB.ooNetwFamilyDeductible,
          ooNetwFamilyDeductibleRemaining: ptRecordVOB.ooNetwFamilyDeductibleRemaining,
          ooNetwOopIncluded: ptRecordVOB.ooNetwOopIncluded,
          ooNetwOopMax: ptRecordVOB.ooNetwOopMax,
          ooNetwOopMaxRemaining: ptRecordVOB.ooNetwOopMaxRemaining,
          ooNetwFamilyOopMax: ptRecordVOB.ooNetwFamilyOopMax,
          ooNetwFamilyOopMaxRemaining: ptRecordVOB.ooNetwFamilyDeductibleRemaining,
          policyNum: ptRecordVOB.policyNum,
          groupNum: ptRecordVOB.groupNum,
          activePolicy: ptRecordVOB.activePolicy,
          policyBeginDate: ptRecordVOB.policyBeginDate,
          policyEndDate: ptRecordVOB.policyEndDate,
        },
      },
      {
        testCase: "maps only ptRecordInsurance properties to the VOB object if all of the required ptRecordVOB are missing and all of the required insurance properties exist",
        vobToMapTo: _.cloneDeep(vobToMapTo),
        ptRecordVOB: {},
        ptRecordInsurance: _.cloneDeep(ptRecordInsurance),
        expectedResult: {
          ...vobToMapTo,

          //mapped properties
          inNetwDeductible: ptRecordInsurance.INNDeductibleAmt,
          inNetwDeductibleRemaining: ptRecordInsurance.INNRemDeductibleAmt,
          inNetwFamilyDeductible: ptRecordInsurance.INNFamilyDeductibleAmt,
          inNetwFamilyDeductibleRemaining: ptRecordInsurance.INNFamilyRemDeductibleAmt,
          inNetwOopIncluded: ptRecordInsurance.INNDeductibleIncInOOPMaxFl,
          inNetwFamilyOopMax: ptRecordInsurance.INNFamilyOOPMaxAmt,
          inNetwFamilyOopMaxRemaining: ptRecordInsurance.INNFamilyRemainingOOPMaxAmt,
          inNetwOopMax: ptRecordInsurance.INNOOPMaxAmt,
          inNetwOopMaxRemaining: ptRecordInsurance.INNRemainingOOPMaxAmt,
          ooNetwDeductible: ptRecordInsurance.OONDeductibleAmt,
          ooNetwDeductibleRemaining: ptRecordInsurance.OONRemDeductibleAmt,
          ooNetwFamilyDeductible: ptRecordInsurance.OONFamilyDeductibleAmt,
          ooNetwFamilyDeductibleRemaining: ptRecordInsurance.OONFamilyRemDeductibleAmt,
          ooNetwOopIncluded: ptRecordInsurance.OONDeductibleIncInOOPMaxFl,
          ooNetwOopMax: ptRecordInsurance.OONOOPMaxAmt,
          ooNetwOopMaxRemaining: ptRecordInsurance.OONRemainingOOPMaxAmt,
          ooNetwFamilyOopMax: ptRecordInsurance.OONFamilyOOPMaxAmt,
          ooNetwFamilyOopMaxRemaining: ptRecordInsurance.OONFamilyRemainingOOPMaxAmt,
          policyNum: ptRecordInsurance.policyNumber,
          groupNum: ptRecordInsurance.groupNumber,
        }
      },
      {
        testCase: "defaults to the original VOB object properties if required properties from ptRecordVOB and ptRecordInsurance are all missing",
        vobToMapTo: _.cloneDeep(vobToMapTo),
        ptRecordVOB: {},
        ptRecordInsurance: {},
        expectedResult: vobToMapTo
      },
    ])("mapVOBs", ({
                                      testCase,
                                      vobToMapTo,
                                      ptRecordVOB,
                                      ptRecordInsurance,
                                      expectedResult
    })=>{

      it(testCase, ()=>{
        const result = admissionsAdvisorUtils.mapVOBs(vobToMapTo, ptRecordVOB, ptRecordInsurance)
        expect(result).toEqual(expectedResult);
      })

    })
})


describe("admissionsAdvisorUtils", () => {
  describe('match VOB classifications by name', () => {
      test('handle matching VOB classifications with patientRecord classificationName', () => {
          const result = admissionsAdvisorUtils.matchClassifications(
              ptRecordVOB,
              vobClassificationsMock
          );
          expect(result.inNetwVobClassifications).toEqual(
              expectedMatchedClassificationResult
          );
          expect(result.ooNetwVobClassifications).toEqual(
            expectedMatchedClassificationResult
        );
      });
  });

  describe("getLowerAmt", () => {
    test("Should return lowest value between two values", () => {
      const number = admissionsAdvisorUtils.getLowerAmt(3, 10)
      expect(number).toEqual(3)
    })
    test("Should not throw with null", () => {
      // @ts-ignore
      const number = admissionsAdvisorUtils.getLowerAmt(3, null)
      expect(number).toEqual(3)
    })
    test("Should handle empty string", () => {
      const number = admissionsAdvisorUtils.getLowerAmt("", 4)
      expect(number).toEqual(4) 
    })
  })

  describe("getVobClassification", () => {
    test("Should find vob classification from loc number", () => {
      const vobClassification = admissionsAdvisorUtils.getVobClassification(2, allVobClassifications) 
      expect(vobClassification?.selectedClassification?.vobClassificationName).toEqual("Substance Abuse Facility - Outpatient")
    })
    test("Should default to the first vob classification", () => {
      const vobClassification = admissionsAdvisorUtils.getVobClassification(1000, allVobClassifications) 
      expect(vobClassification?.selectedClassification?.vobClassificationName).toEqual("Substance Abuse Facility - Inpatient")
    })
  })
})

