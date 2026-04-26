import { riskAssessmentUtils } from "src/admissions-advisor/utils/risk-assessment-utils";
const estimate = {
    "isActive": true,
    "description": "",
    "selectedPFRName": "Total Estimated PFR",
    "priorCareAdjustmentPfr": 6545,
    "crossoverAdjustmentPfr": 0,
    "financialAssistanceAdjustmentPfr": 0,
    "client": {
      "clientId": 104611,
      "clientName": "Wellness Treatment"
    },
    "facility": {
      "facilityId": 106147,
      "facilityName": "Florida Inpatient Treatment Center"
    },
    "serviceLevel": "inpatient",
    "quoteMethod": "avglos",
    "admissionDate": "Thu May 16 2024",
    "selectedLevelsOfCareFacilityType": "selected",
    "selectedLevelsOfCare": [
      {
        "facilityLevelOfCareId": 5398,
        "clientFacilityId": 106147,
        "cfgLevelOfCareId": 2,
        "facilityLevelOfCareCode": "H0014",
        "facilityLevelOfCareName": "Ambulatory Detox (Alcohol/Benzodiazepines) - Day 1",
        "sortOrder": 1,
        "perDiemOperatingCost": 2000,
        "minRevenueAmount": 1000,
        "minRevenueFlatRate": false,
        "facilityLocRlos": {
          "losDays": 7,
          "clientFacilityId": 106147,
          "facilityLevelOfCareId": 5398,
          "facilityLocRlosId": 882
        },
        "facilityName": "Florida Inpatient Treatment Center",
        "facilityPayorLocRateLos": {
          "facilityPayorLocRateLosId": 6817,
          "facilityLevelOfCareId": 5398,
          "facilityPayorPlanId": 934,
          "clientFacilityId": 106147,
          "effectiveDate": "2024-01-01",
          "pdrRate": 950,
          "losDays": 7,
          "entryType": "",
          "isCovered": true,
          "cfgPayorPlanId": 32
        },
        "vobClassificationId": 1,
        "thirdPartyAverageInnLos": 1,
        "thirdPartyAverageInnPdr": 1000,
        "thirdPartyAverageOnnLos": 1,
        "thirdPartyAverageOnnPdr": 1000,
        "cfgLocType": 0,
        "manualRatesLos": {
          "pdrRate": 950,
          "losDays": 0
        },
        "scaRatesLos": {
          "pdrRate": 0,
          "losDays": 0
        },
        "selectedRateLos": {
          "pdrRate": 950,
          "losDays": 7
        }
      },
      {
        "facilityLevelOfCareId": 5404,
        "clientFacilityId": 106147,
        "cfgLevelOfCareId": 8,
        "facilityLevelOfCareCode": "H0037",
        "facilityLevelOfCareName": "ED - PHP",
        "sortOrder": 2,
        "perDiemOperatingCost": 0,
        "minRevenueAmount": 0,
        "minRevenueFlatRate": false,
        "facilityLocRlos": {
          "losDays": 0
        },
        "facilityName": "Florida Inpatient Treatment Center",
        "facilityPayorLocRateLos": {
          "facilityPayorLocRateLosId": 6819,
          "facilityLevelOfCareId": 5404,
          "facilityPayorPlanId": 934,
          "clientFacilityId": 106147,
          "effectiveDate": "2024-01-01",
          "pdrRate": 150,
          "losDays": 20,
          "entryType": "",
          "isCovered": false,
          "cfgPayorPlanId": 32
        },
        "vobClassificationId": 4,
        "thirdPartyAverageInnLos": 20,
        "thirdPartyAverageInnPdr": 350,
        "thirdPartyAverageOnnLos": 20,
        "thirdPartyAverageOnnPdr": 350,
        "cfgLocType": 0,
        "manualRatesLos": {
          "pdrRate": 150,
          "losDays": 0
        },
        "scaRatesLos": {
          "pdrRate": 0,
          "losDays": 0
        },
        "selectedRateLos": {
          "pdrRate": 150,
          "losDays": 20
        }
      }
    ],
    "hasPriorCare": false,
    "hasFinancialAssistance": false,
    "priorCare": {
      "priorCareProvider": {
        "name": "",
        "value": ""
      },
      "thirdPartyPayerStatus": {
        "name": "",
        "value": ""
      },
      "facility": {
        "facilityId": null,
        "facilityName": ""
      },
      "priorThirdPartyLevelsOfCare": [],
      "priorFacilityLevelsOfCare": []
    },
    "financialAssistance": {
      "isValid": false,
      "inValidReason": "",
      "patientIncomeExpenses": {
        "incomeSources": []
      },
      "natlPovertyThreshold": 0,
      "clientFplApprovalThreshold": 0,
      "capacityToPayScore": 0,
      "incomeVerificationScore": 0,
      "disposableIncome": 0,
      "retirementIncome": 0,
      "businessIncome": 0,
      "investmentIncome": 0,
      "alimonyIncome": 0,
      "avgWealthIncome": 0,
      "qualifiesForAssistance": false,
      "scholarshipPercentage": 0
    },
    "planYearCrossover": {
      "hasPlanYearCrossover": false,
      "crossoverDays": 0,
      "usingPlanYearCrossoverPfr": false,
      "planYearCrossoverConfirmed": false
    },
    "finPay": {},
    "crmPrefilledLoC": [],
    "totalEstimatedPfr": 6545,
    "riskAssessmentForm": {
      "isValid": true,
      "facility": {
        "facilityId": 106147,
        "facilityName": "Florida Inpatient Treatment Center"
      },
      "facilityIds": [
        106147,
        106148,
        106149,
        106150
      ],
      "payorRisk": {
        "payorRiskId": 1,
        "payorRiskName": "In Network"
      },
      "timingRisk": {
        "timingRiskName": ""
      },
      "riskClass": {
        "riskClassId": 2,
        "riskClassName": "Risk Class 2: In Network High PFR"
      },
      "referralSource": {
        "facilityId": 106147,
        "clientReferralSourceId": 353,
        "facilityReferralSourceId": 353,
        "clientId": 104611,
        "facilityReferralSourceName": "Google",
        "clientReferralSourceName": "Google"
      },
      "compareBest": false,
      "showCleared": true,
      "facilityCensus": 50
    }
  }

const riskThresholds = [
    {
      "facilityRiskThresholdId": 352,
      "clientFacilityId": 106147,
      "cfgRiskThresholdId": 2,
      "cfgRiskThresholdCode": "PFRCONCRISK",
      "lowRisk": 5,
      "mediumRisk": 20,
      "highRisk": 40
    },
    {
      "facilityRiskThresholdId": 701,
      "clientFacilityId": 106147,
      "cfgRiskThresholdId": 3,
      "cfgRiskThresholdCode": "PROFITABILITYRISK",
      "lowRisk": 25,
      "mediumRisk": 15,
      "highRisk": 5
    },
    {
      "facilityRiskThresholdId": 1568,
      "clientFacilityId": 106147,
      "cfgRiskThresholdId": 4,
      "cfgRiskThresholdCode": "INPATREFSRCPROFITRISK",
      "lowRisk": 700,
      "mediumRisk": 600,
      "highRisk": 500
    },
    {
      "facilityRiskThresholdId": 1569,
      "clientFacilityId": 106147,
      "cfgRiskThresholdId": 5,
      "cfgRiskThresholdCode": "OUTPATREFSRCPROFITRISK",
      "lowRisk": 400,
      "mediumRisk": 350,
      "highRisk": 300
    },
    {
      "facilityRiskThresholdId": 1570,
      "clientFacilityId": 106147,
      "cfgRiskThresholdId": 6,
      "cfgRiskThresholdCode": "AMARISK",
      "lowRisk": 3,
      "mediumRisk": 5,
      "highRisk": 6
    }
]

describe("Calculate Patient Days to Reimbursement", () => {
    test("Calculates value and risk as low", () => {
        const {risk, value} = riskAssessmentUtils.calcReimbursementDays(estimate, 1000, riskThresholds)
        expect(risk).toEqual(0)
        expect(value).toEqual(1.0526315789473684)
    })

    test("Calculates value and risk as medium", () => {
        const {risk, value} = riskAssessmentUtils.calcReimbursementDays(estimate, 3200, riskThresholds)
        expect(risk).toEqual(1)
        expect(value).toEqual(3.3684210526315788)
    })

    test("Calculates value and risk as high", () => {
        const {risk, value} = riskAssessmentUtils.calcReimbursementDays(estimate, 7000, riskThresholds)
        expect(risk).toEqual(2)
        expect(value).toEqual(7.368421052631579)
    })
})