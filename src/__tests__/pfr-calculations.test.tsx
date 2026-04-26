import {
  EstimatorBody,
  PFRSummary,
} from "../admissions-advisor/models/estimator";
import { Vob } from "../admissions-advisor/models/vob";
import { admissionsAdvisorUtils } from "../admissions-advisor/utils/admission-advisor-utils";

const mockEstimateData: EstimatorBody = {
  isActive: true,
  description: "Arlo Parks - 01/24/2023",
  selectedPFRName: "Total Estimated PFR",
  totalEstimatedPfr: 6000,
  priorCareAdjustmentPfr: 6000,
  crossoverAdjustmentPfr: 0,
  financialAssistanceAdjustmentPfr: 0,
  client: {
    clientName: "Apollo",
    clientId: 100068,
  },
  facility: {
    facilityId: 100104,
    facilityName: "ApolloTwentyTwo",
  },
  serviceLevel: "inpatient",
  quoteMethod: "avglos",
  admissionDate: "Wed Jan 25 2023",
  selectedLevelsOfCareFacilityType: "selected",
  selectedLevelsOfCare: [
    {
      facilityLevelOfCareId: 53,
      clientFacilityId: 100104,
      cfgLevelOfCareId: 1,
      facilityLevelOfCareCode: "CPT0126",
      facilityLevelOfCareName: "Detoxification",
      isAddOnLos: false,
      sortOrder: 1,
      facilityLocRlos: {
        losDays: 0,
      },
      facilityPayorLocRateLos: {
        facilityPayorLocRateLosId: 16,
        facilityLevelOfCareId: 53,
        facilityPayorPlanId: 4,
        effectiveDate: "2023-01-01",
        pdrRate: 500,
        losDays: 10,
        entryType: "payer",
        isCovered: true,
      },
      vobClassificationId: 1,
      thirdPartyAverageInnLos: 7,
      thirdPartyAverageInnPdr: 1000,
      thirdPartyAverageOnnLos: 7,
      thirdPartyAverageOnnPdr: 1000,
      manualRatesLos: {
        pdrRate: 0,
        losDays: 0,
      },
      scaRatesLos: {
        pdrRate: 0,
        losDays: 0,
      },
      selectedRateLos: {
        pdrRate: 500,
        losDays: 10,
      },
    },
    {
      facilityLevelOfCareId: 54,
      clientFacilityId: 100104,
      cfgLevelOfCareId: 3,
      facilityLevelOfCareCode: "Res",
      facilityLevelOfCareName: "Residential Treatment",
      isAddOnLos: false,
      sortOrder: 2,
      facilityLocRlos: {
        losDays: 30,
        clientFacilityId: 100104,
        facilityLevelOfCareId: 54,
        facilityLocRlosId: 12,
      },
      facilityPayorLocRateLos: {
        facilityPayorLocRateLosId: 13,
        facilityLevelOfCareId: 54,
        facilityPayorPlanId: 4,
        effectiveDate: "2023-01-01",
        pdrRate: 600,
        losDays: 20,
        entryType: "payer",
        isCovered: true,
      },
      vobClassificationId: 1,
      thirdPartyAverageInnLos: 21,
      thirdPartyAverageInnPdr: 800,
      thirdPartyAverageOnnLos: 21,
      thirdPartyAverageOnnPdr: 800,
      manualRatesLos: {
        pdrRate: 0,
        losDays: 0,
      },
      scaRatesLos: {
        pdrRate: 0,
        losDays: 0,
      },
      selectedRateLos: {
        pdrRate: 600,
        losDays: 20,
      },
    },
  ],
  hasPriorCare: false,
  hasFinancialAssistance: false,
  finPay: {},
};

const mockVobData: Vob = {
  isValid: true,
  selfPay: false,
  digitalVerificationMethod: false,
  client: {
    clientId: 100068,
    clientName: "Apollo",
  },
  facility: {
    facilityId: 100104,
    facilityName: "ApolloTwentyTwo",
  },
  payer: {
    payorId: 15,
    payorName: "BCBS",
    payorCode: "546",
    inNetwork: false,
  },
  plan: {
    payorPlanId: 61,
    planName: "BCBS - Independence Blue Cross (Indemnity Products)",
    planCode: "",
    facilityPlanId: 4,
    pdrRate: 500,
    losDays: 3,
  },
  groupNum: "",
  policyNum: "",
  liveVOB: false,
  activePolicy: true,
  policyBeginDate: "2022-08-01",
  policyEndDate: "2023-02-17",
  inNetwDeductible: undefined,
  inNetwDeductibleRemaining: undefined,
  inNetwFamilyDeductible: undefined,
  inNetwFamilyDeductibleRemaining: undefined,
  inNetwOopIncluded: false,
  inNetwOopMax: undefined,
  inNetwOopMaxRemaining: undefined,
  inNetwFamilyOopMax: undefined,
  inNetwFamilyOopMaxRemaining: undefined,
  inNetwVobClassifications: [],
  ooNetwDeductible: 2000,
  ooNetwDeductibleRemaining: 2000,
  ooNetwFamilyDeductible: 2000,
  ooNetwFamilyDeductibleRemaining: 2000,
  ooNetwOopIncluded: true,
  ooNetwOopMax: 8000,
  ooNetwOopMaxRemaining: 8000,
  ooNetwFamilyOopMax: 8000,
  ooNetwFamilyOopMaxRemaining: 8000,
  ooNetwVobClassifications: [
    {
      selectedClassification: {
        vobClassificationId: 3,
        vobClassificationName: "Substance Abuse Facility - Inpatient",
        vobClassificationDesc: "Substance Abuse Facility - Inpatient",
      },
      coInsurance: 25,
      coPay: 150,
      maxDays: 5,
      coPaySelection: "y",
    },
  ],
};

test("patient pfr unit test", () => {
  const pfrSummary: PFRSummary =
    admissionsAdvisorUtils.calculateFinancialSummary(
      mockEstimateData,
      mockVobData
    );
  
  const expectedPfr: PFRSummary = {
    lengthOfStay: 30,
    lengthOfStayCovered: 30,
    lengthOfStayUnCovered: 0,
    coveredCharges: 17000,
    unCoveredCharges: 0,
    netPFR: 6500,
    subtotalPFR: 6500,
    totalSurcharges: 0,
    totalPFR: 6500,
    scholarshipAdjustedSubtotalPFR: 0,
    scholarshipAdjustedSurcharge: 0,
    scholarshipAdjustedTotalPFR: 0,
    coveredSvcsPfr: 6500,
    patientTotalCoPays: 750,
    patientTotalCoInsurance: 3750,
    remainingDeductible: 0,
    deductible: 2000,
    deductibleSpent: 2000,
    oopMaxFromVob: 8000,
    remainingOopMaxFromVob: 8000,
    remainingOopMaxAfterServices: 1500,
    includeOOPmax: true
  };

  expect(pfrSummary).toEqual(expectedPfr);
});

const mockOPEstimateData: EstimatorBody = {
  isActive: true,
  description: "Arlo Parks - 01/24/2023",
  selectedPFRName: "Total Estimated PFR",
  totalEstimatedPfr: 6000,
  priorCareAdjustmentPfr: 6000,
  crossoverAdjustmentPfr: 0,
  financialAssistanceAdjustmentPfr: 0,
  client: {
    clientName: "Apollo",
    clientId: 100068,
  },
  facility: {
    facilityId: 100104,
    facilityName: "ApolloTwentyTwo",
  },
  serviceLevel: "outpatient",
  quoteMethod: "avglos",
  admissionDate: "Wed Jan 25 2023",
  selectedLevelsOfCareFacilityType: "selected",
  selectedLevelsOfCare: [
    {
      facilityLevelOfCareId: 53,
      clientFacilityId: 100104,
      cfgLevelOfCareId: 1,
      facilityLevelOfCareCode: "CPT0126",
      facilityLevelOfCareName: "Detoxification",
      isAddOnLos: false,
      sortOrder: 1,
      facilityLocRlos: {
        losDays: 0,
      },
      facilityPayorLocRateLos: {
        facilityPayorLocRateLosId: 16,
        facilityLevelOfCareId: 53,
        facilityPayorPlanId: 4,
        effectiveDate: "2023-01-01",
        pdrRate: 500,
        losDays: 10,
        entryType: "payer",
        isCovered: true,
      },
      vobClassificationId: 1,
      thirdPartyAverageInnLos: 7,
      thirdPartyAverageInnPdr: 1000,
      thirdPartyAverageOnnLos: 7,
      thirdPartyAverageOnnPdr: 1000,
      manualRatesLos: {
        pdrRate: 0,
        losDays: 0,
      },
      scaRatesLos: {
        pdrRate: 0,
        losDays: 0,
      },
      selectedRateLos: {
        pdrRate: 500,
        losDays: 10,
      },
    },
    {
      facilityLevelOfCareId: 54,
      clientFacilityId: 100104,
      cfgLevelOfCareId: 3,
      facilityLevelOfCareCode: "Res",
      facilityLevelOfCareName: "Residential Treatment",
      isAddOnLos: false,
      sortOrder: 2,
      facilityLocRlos: {
        losDays: 30,
        clientFacilityId: 100104,
        facilityLevelOfCareId: 54,
        facilityLocRlosId: 12,
      },
      facilityPayorLocRateLos: {
        facilityPayorLocRateLosId: 13,
        facilityLevelOfCareId: 54,
        facilityPayorPlanId: 4,
        effectiveDate: "2023-01-01",
        pdrRate: 600,
        losDays: 20,
        entryType: "payer",
        isCovered: true,
      },
      vobClassificationId: 1,
      thirdPartyAverageInnLos: 21,
      thirdPartyAverageInnPdr: 800,
      thirdPartyAverageOnnLos: 21,
      thirdPartyAverageOnnPdr: 800,
      manualRatesLos: {
        pdrRate: 0,
        losDays: 0,
      },
      scaRatesLos: {
        pdrRate: 0,
        losDays: 0,
      },
      selectedRateLos: {
        pdrRate: 600,
        losDays: 20,
      },
    },
    {
      facilityLevelOfCareId: 54,
      clientFacilityId: 100104,
      cfgLevelOfCareId: 3,
      cfgLocType: 1,
      facilityLevelOfCareCode: "Adm",
      facilityLevelOfCareName: "Admissions Fee",
      isAddOnLos: false,
      sortOrder: 23,
      facilitySurcharge: {
        serviceDate: "2023-01-01",
        feePct: .03,
      },
      // vobClassificationId: 1,
      // thirdPartyAverageInnLos: 0,
      // thirdPartyAverageInnPdr: 0,
      // thirdPartyAverageOnnLos: 0,
      // thirdPartyAverageOnnPdr: 0,
      // manualRatesLos: {
      //   pdrRate: 0,
      //   losDays: 0,
      // },
      // scaRatesLos: {
      //   pdrRate: 0,
      //   losDays: 0,
      // },
      // selectedRateLos: {
      //   pdrRate: 0,
      //   losDays: 0,
      // },
    },
  ],
  hasPriorCare: false,
  hasFinancialAssistance: false,
  finPay: {},
};

test("patient pfr op test", () => {
  const pfrSummary: PFRSummary =
      admissionsAdvisorUtils.calculateFinancialSummary(
          mockOPEstimateData,
          mockVobData
      );

  const expectedPfr: PFRSummary = {
      lengthOfStay: 30,
      lengthOfStayCovered: 30,
      lengthOfStayUnCovered: 0,
      coveredCharges: 17000,
      unCoveredCharges: 0,
      netPFR: 8000,
      subtotalPFR: 8000,
      totalSurcharges: 0,
      totalPFR: 8000,
      scholarshipAdjustedSubtotalPFR: 0,
      scholarshipAdjustedSurcharge: 0,
      scholarshipAdjustedTotalPFR: 0,
      coveredSvcsPfr: 10250,
      patientTotalCoPays: 4500,
      patientTotalCoInsurance: 3750,
      remainingDeductible: 0,
      deductible: 2000,
      deductibleSpent: 2000,
      oopMaxFromVob: 8000,
      remainingOopMaxFromVob: 8000,
      remainingOopMaxAfterServices: 0,
      includeOOPmax: true
  };

  expect(pfrSummary).toEqual(expectedPfr);
});
