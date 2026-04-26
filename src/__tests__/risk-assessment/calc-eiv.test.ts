import { riskAssessmentUtils } from "src/admissions-advisor/utils/risk-assessment-utils";

const priorCarePfrSummary = {
    "lengthOfStay": 27,
    "lengthOfStayCovered": 27,
    "lengthOfStayUnCovered": 0,
    "coveredCharges": 12695,
    "unCoveredCharges": 0,
    "netPFR": 1269.5,
    "subtotalPFR": 1269.5,
    "totalSurcharges": 0,
    "totalPFR": 1269.5,
    "scholarshipAdjustedSubtotalPFR": 0,
    "scholarshipAdjustedSurcharge": 0,
    "scholarshipAdjustedTotalPFR": 0,
    "coveredSvcsPfr": 1269.5,
    "patientTotalCoPays": 0,
    "patientTotalCoInsurance": 1269.5,
    "remainingDeductible": 0,
    "deductible": 0,
    "deductibleSpent": 0,
    "oopMax": 10000,
    "remainingOopMax": 4350.5,
    "includeOOPmax": true
}

const priorCareEstimate = {
    "isActive": true,
    "description": "",
    "selectedPFRName": "Prior Care Adjusted PFR",
    "totalEstimatedPfr": 1899.5,
    "priorCareAdjustmentPfr": 1269.5,
    "crossoverAdjustmentPfr": 2724.75,
    "financialAssistanceAdjustmentPfr": 0,
    "client": {
      "clientName": "Square Medical Group",
      "clientId": 100093
    },
    "facility": {
      "facilityId": 100121,
      "facilityName": "SMG "
    },
    "serviceLevel": "inpatient",
    "quoteMethod": "avglos",
    "admissionDate": "Tue May 14 2024",
    "selectedLevelsOfCareFacilityType": "selected",
    "selectedLevelsOfCare": [
      {
        "facilityLevelOfCareId": 3,
        "clientFacilityId": 100121,
        "cfgLevelOfCareId": 3,
        "facilityLevelOfCareCode": "123-4222",
        "facilityLevelOfCareName": "Residential 2",
        "sortOrder": 1,
        "perDiemOperatingCost": 8000,
        "minRevenueAmount": 11000,
        "minRevenueFlatRate": true,
        "facilityLocRlos": {
          "losDays": 30,
          "clientFacilityId": 100121,
          "facilityLevelOfCareId": 3,
          "facilityLocRlosId": 1
        },
        "facilityName": "SMG ",
        "facilityPayorLocRateLos": {
          "facilityPayorLocRateLosId": 1,
          "facilityLevelOfCareId": 3,
          "facilityPayorPlanId": 1,
          "clientFacilityId": 100121,
          "effectiveDate": "2023-01-01",
          "pdrRate": 385,
          "losDays": 7,
          "entryType": "payer",
          "isCovered": true,
          "cfgPayorPlanId": 1
        },
        "vobClassificationId": 1,
        "thirdPartyAverageInnLos": 21,
        "thirdPartyAverageInnPdr": 800,
        "thirdPartyAverageOnnLos": 21,
        "thirdPartyAverageOnnPdr": 800,
        "cfgLocType": 0,
        "manualRatesLos": {
          "pdrRate": 385,
          "losDays": 0
        },
        "scaRatesLos": {
          "pdrRate": 0,
          "losDays": 0
        },
        "selectedRateLos": {
          "pdrRate": 385,
          "losDays": 7
        }
      },
      {
        "facilityLevelOfCareId": 5427,
        "clientFacilityId": 100121,
        "cfgLevelOfCareId": 8,
        "facilityLevelOfCareCode": "H0037",
        "facilityLevelOfCareName": "ED - PHP",
        "sortOrder": 8,
        "perDiemOperatingCost": 500,
        "minRevenueAmount": 600,
        "minRevenueFlatRate": false,
        "facilityLocRlos": {
          "losDays": 2,
          "clientFacilityId": 100121,
          "facilityLevelOfCareId": 5427,
          "facilityLocRlosId": 904
        },
        "facilityName": "SMG ",
        "facilityPayorLocRateLos": {
          "facilityPayorLocRateLosId": 7434,
          "facilityLevelOfCareId": 5427,
          "facilityPayorPlanId": 1,
          "clientFacilityId": 100121,
          "effectiveDate": "2024-01-01",
          "pdrRate": 500,
          "losDays": 20,
          "entryType": "",
          "isCovered": true,
          "cfgPayorPlanId": 1
        },
        "vobClassificationId": 4,
        "thirdPartyAverageInnLos": 20,
        "thirdPartyAverageInnPdr": 350,
        "thirdPartyAverageOnnLos": 20,
        "thirdPartyAverageOnnPdr": 350,
        "cfgLocType": 0,
        "manualRatesLos": {
          "pdrRate": 500,
          "losDays": 0
        },
        "scaRatesLos": {
          "pdrRate": 0,
          "losDays": 0
        },
        "selectedRateLos": {
          "pdrRate": 500,
          "losDays": 20
        }
      }
    ],
    "hasPriorCare": true,
    "hasFinancialAssistance": false,
    "priorCare": {
      "priorCareProvider": {
        "name": "Third Party",
        "value": "thirdparty"
      },
      "thirdPartyPayerStatus": {
        "name": "Average In-Network",
        "value": "innetw"
      },
      "facility": {
        "facilityId": 100121,
        "facilityName": "SMG "
      },
      "priorThirdPartyLevelsOfCare": [
        {
          "levelOfCareId": 64,
          "levelOfCareCode": "100",
          "levelOfCareName": "3rd Party Hospital Inpatient",
          "levelOfCareDesc": "3rd Party Hospital Inpatient",
          "ormVersion": 0,
          "createUserId": "finpay",
          "createDt": "2023-02-16T00:00:00.000Z",
          "lastUpdateUserId": "finpay",
          "lastUpdateDt": "2023-02-16T00:00:00.000Z",
          "vobClassificationId": 6,
          "thirdPartyAverageInnLos": 4,
          "thirdPartyAverageInnPdr": 1500,
          "thirdPartyAverageOnnLos": 4,
          "thirdPartyAverageOnnPdr": 1500,
          "locType": 0,
          "lengthOfStay": 5
        }
      ],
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
      "usingPlanYearCrossoverPfr": true,
      "planYearCrossoverConfirmed": true
    },
    "finPay": {},
    "crmPrefilledLoC": [],
    "riskAssessmentForm": {
      "isValid": true,
      "facility": {
        "facilityId": 100121,
        "facilityName": "SMG "
      },
      "facilityIds": [
        100121,
        104055,
        104056,
        104057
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
        "facilityId": 100121,
        "clientReferralSourceId": null,
        "facilityReferralSourceId": 40,
        "clientId": 100093,
        "facilityReferralSourceName": "Facility Level Test",
        "clientReferralSourceName": ""
      },
      "compareBest": false,
      "showCleared": true,
      "facilityCensus": 50
    }
}

const vob = {
    "isValid": true,
    "selfPay": false,
    "digitalVerificationMethod": false,
    "client": {
      "clientId": 100093,
      "clientName": "Square Medical Group"
    },
    "facility": {
      "facilityId": 100121,
      "facilityName": "SMG "
    },
    "payer": {
      "payorId": 1,
      "payorName": "6 Degrees Health",
      "payorCode": "550",
      "inNetwork": true
    },
    "plan": {
      "payorPlanId": 1,
      "planName": "6 Degrees Health - ALL",
      "planCode": "165",
      "facilityPlanId": 1,
      "pdrRate": 100,
      "losDays": 4
    },
    "groupNum": "",
    "policyNum": "",
    "liveVOB": false,
    "activePolicy": true,
    "policyBeginDate": "2024-01-01T07:00:00.000Z",
    "policyEndDate": "2024-12-31T07:00:00.000Z",
    "inNetwDeductible": 1000,
    "inNetwDeductibleRemaining": 700,
    "inNetwOopIncluded": true,
    "inNetwOopMax": 10000,
    "inNetwOopMaxRemaining": 7000,
    "inNetwVobClassifications": [
      {
        "id": 0.6243895941730091,
        "inNetwork": true,
        "selectedClassification": {
          "vobClassificationId": 1,
          "vobClassificationName": "Substance Abuse Facility - Inpatient",
          "vobClassificationDesc": "Substance Abuse Facility - Inpatient",
          "ormVersion": 0,
          "createUserId": "finpay",
          "createDt": "2023-02-16T00:00:00.000Z",
          "lastUpdateUserId": "finpay",
          "lastUpdateDt": "2023-02-16T00:00:00.000Z",
          "isInpatient": true
        },
        "coPaySelection": "n",
        "coInsurance": 10,
        "coPay": null,
        "maxDays": null
      }
    ],
    "ooNetwOopIncluded": true,
    "ooNetwVobClassifications": [
      {
        "id": 0.42782475444732104,
        "inNetwork": true,
        "selectedClassification": {
          "vobClassificationId": 1,
          "vobClassificationName": "Substance Abuse Facility - Inpatient",
          "vobClassificationDesc": "Substance Abuse Facility - Inpatient",
          "ormVersion": 0,
          "createUserId": "finpay",
          "createDt": "2023-02-16T00:00:00.000Z",
          "lastUpdateUserId": "finpay",
          "lastUpdateDt": "2023-02-16T00:00:00.000Z",
          "isInpatient": true
        },
        "coPaySelection": "n",
        "coInsurance": null,
        "coPay": null,
        "maxDays": null
      }
    ],
    "vobId": 7928,
    "patientNotes": [],
}

const planYearCrossOverEstimate = {
  "isActive": true,
  "description": "",
  "selectedPFRName": "Plan Crossover",
  "totalEstimatedPfr": 1899.5,
  "priorCareAdjustmentPfr": 1899.5,
  "crossoverAdjustmentPfr": 2782.5,
  "financialAssistanceAdjustmentPfr": 0,
  "client": {
    "clientName": "Square Medical Group",
    "clientId": 100093
  },
  "facility": {
    "facilityId": 100121,
    "facilityName": "SMG "
  },
  "serviceLevel": "inpatient",
  "quoteMethod": "avglos",
  "admissionDate": "Fri May 17 2024",
  "selectedLevelsOfCareFacilityType": "selected",
  "selectedLevelsOfCare": [
    {
      "facilityLevelOfCareId": 3,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 3,
      "facilityLevelOfCareCode": "123-4222",
      "facilityLevelOfCareName": "Residential 2",
      "sortOrder": 1,
      "perDiemOperatingCost": 8000,
      "minRevenueAmount": 11000,
      "minRevenueFlatRate": true,
      "facilityLocRlos": {
        "losDays": 30,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 3,
        "facilityLocRlosId": 1
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "facilityPayorLocRateLosId": 1,
        "facilityLevelOfCareId": 3,
        "facilityPayorPlanId": 1,
        "clientFacilityId": 100121,
        "effectiveDate": "2023-01-01",
        "pdrRate": 385,
        "losDays": 7,
        "entryType": "payer",
        "isCovered": true,
        "cfgPayorPlanId": 1
      },
      "vobClassificationId": 1,
      "thirdPartyAverageInnLos": 21,
      "thirdPartyAverageInnPdr": 800,
      "thirdPartyAverageOnnLos": 21,
      "thirdPartyAverageOnnPdr": 800,
      "cfgLocType": 0,
      "manualRatesLos": {
        "pdrRate": 385,
        "losDays": 0
      },
      "scaRatesLos": {
        "pdrRate": 0,
        "losDays": 0
      },
      "selectedRateLos": {
        "pdrRate": 385,
        "losDays": 7
      }
    },
    {
      "facilityLevelOfCareId": 5427,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 8,
      "facilityLevelOfCareCode": "H0037",
      "facilityLevelOfCareName": "ED - PHP",
      "sortOrder": 8,
      "perDiemOperatingCost": 500,
      "minRevenueAmount": 600,
      "minRevenueFlatRate": false,
      "facilityLocRlos": {
        "losDays": 2,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 5427,
        "facilityLocRlosId": 904
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "facilityPayorLocRateLosId": 7434,
        "facilityLevelOfCareId": 5427,
        "facilityPayorPlanId": 1,
        "clientFacilityId": 100121,
        "effectiveDate": "2024-01-01",
        "pdrRate": 500,
        "losDays": 20,
        "entryType": "",
        "isCovered": true,
        "cfgPayorPlanId": 1
      },
      "vobClassificationId": 4,
      "thirdPartyAverageInnLos": 20,
      "thirdPartyAverageInnPdr": 350,
      "thirdPartyAverageOnnLos": 20,
      "thirdPartyAverageOnnPdr": 350,
      "cfgLocType": 0,
      "manualRatesLos": {
        "pdrRate": 500,
        "losDays": 0
      },
      "scaRatesLos": {
        "pdrRate": 0,
        "losDays": 0
      },
      "selectedRateLos": {
        "pdrRate": 500,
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
    "hasPlanYearCrossover": true,
    "crossoverDays": 24,
    "usingPlanYearCrossoverPfr": true,
    "planYearCrossoverConfirmed": true
  },
  "finPay": {},
  "crmPrefilledLoC": [],
  "riskAssessmentForm": {
    "isValid": true,
    "facility": {
      "facilityId": 100121,
      "facilityName": "SMG "
    },
    "facilityIds": [
      100121,
      104055,
      104056,
      104057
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
      "facilityId": 100121,
      "clientReferralSourceId": null,
      "facilityReferralSourceId": 40,
      "clientId": 100093,
      "facilityReferralSourceName": "Facility Level Test",
      "clientReferralSourceName": ""
    },
    "compareBest": false,
    "showCleared": true,
    "facilityCensus": 50
  }
}

const planYearCrossOverPfrSummary = {
  "lengthOfStay": 27,
  "lengthOfStayCovered": 27,
  "lengthOfStayUnCovered": 0,
  "coveredCharges": 12695,
  "unCoveredCharges": 0,
  "netPFR": 1899.5,
  "subtotalPFR": 1899.5,
  "totalSurcharges": 0,
  "totalPFR": 1899.5,
  "scholarshipAdjustedSubtotalPFR": 0,
  "scholarshipAdjustedSurcharge": 0,
  "scholarshipAdjustedTotalPFR": 0,
  "coveredSvcsPfr": 1899.5,
  "patientTotalCoPays": 0,
  "patientTotalCoInsurance": 1199.5,
  "remainingDeductible": 0,
  "deductible": 700,
  "deductibleSpent": 700,
  "oopMax": 10000,
  "remainingOopMax": 5100.5,
  "includeOOPmax": true
}

const notUsingPlanYearCrossOverEstimate = {
  "isActive": true,
  "description": "",
  "selectedPFRName": "Plan Crossover",
  "totalEstimatedPfr": 1899.5,
  "priorCareAdjustmentPfr": 1899.5,
  "crossoverAdjustmentPfr": 1899.5,
  "financialAssistanceAdjustmentPfr": 0,
  "client": {
    "clientName": "Square Medical Group",
    "clientId": 100093
  },
  "facility": {
    "facilityId": 100121,
    "facilityName": "SMG "
  },
  "serviceLevel": "inpatient",
  "quoteMethod": "avglos",
  "admissionDate": "Fri May 17 2024",
  "selectedLevelsOfCareFacilityType": "selected",
  "selectedLevelsOfCare": [
    {
      "facilityLevelOfCareId": 3,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 3,
      "facilityLevelOfCareCode": "123-4222",
      "facilityLevelOfCareName": "Residential 2",
      "sortOrder": 1,
      "perDiemOperatingCost": 8000,
      "minRevenueAmount": 11000,
      "minRevenueFlatRate": true,
      "facilityLocRlos": {
        "losDays": 30,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 3,
        "facilityLocRlosId": 1
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "facilityPayorLocRateLosId": 1,
        "facilityLevelOfCareId": 3,
        "facilityPayorPlanId": 1,
        "clientFacilityId": 100121,
        "effectiveDate": "2023-01-01",
        "pdrRate": 385,
        "losDays": 7,
        "entryType": "payer",
        "isCovered": true,
        "cfgPayorPlanId": 1
      },
      "vobClassificationId": 1,
      "thirdPartyAverageInnLos": 21,
      "thirdPartyAverageInnPdr": 800,
      "thirdPartyAverageOnnLos": 21,
      "thirdPartyAverageOnnPdr": 800,
      "cfgLocType": 0,
      "manualRatesLos": {
        "pdrRate": 385,
        "losDays": 0
      },
      "scaRatesLos": {
        "pdrRate": 0,
        "losDays": 0
      },
      "selectedRateLos": {
        "pdrRate": 385,
        "losDays": 7
      }
    },
    {
      "facilityLevelOfCareId": 5427,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 8,
      "facilityLevelOfCareCode": "H0037",
      "facilityLevelOfCareName": "ED - PHP",
      "sortOrder": 8,
      "perDiemOperatingCost": 500,
      "minRevenueAmount": 600,
      "minRevenueFlatRate": false,
      "facilityLocRlos": {
        "losDays": 2,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 5427,
        "facilityLocRlosId": 904
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "facilityPayorLocRateLosId": 7434,
        "facilityLevelOfCareId": 5427,
        "facilityPayorPlanId": 1,
        "clientFacilityId": 100121,
        "effectiveDate": "2024-01-01",
        "pdrRate": 500,
        "losDays": 20,
        "entryType": "",
        "isCovered": true,
        "cfgPayorPlanId": 1
      },
      "vobClassificationId": 4,
      "thirdPartyAverageInnLos": 20,
      "thirdPartyAverageInnPdr": 350,
      "thirdPartyAverageOnnLos": 20,
      "thirdPartyAverageOnnPdr": 350,
      "cfgLocType": 0,
      "manualRatesLos": {
        "pdrRate": 500,
        "losDays": 0
      },
      "scaRatesLos": {
        "pdrRate": 0,
        "losDays": 0
      },
      "selectedRateLos": {
        "pdrRate": 500,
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
    "hasPlanYearCrossover": true,
    "crossoverDays": 24,
    "usingPlanYearCrossoverPfr": false,
    "planYearCrossoverConfirmed": true
  },
  "finPay": {},
  "crmPrefilledLoC": [],
  "riskAssessmentForm": {
    "isValid": true,
    "facility": {
      "facilityId": 100121,
      "facilityName": "SMG "
    },
    "facilityIds": [
      100121,
      104055,
      104056,
      104057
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
      "facilityId": 100121,
      "clientReferralSourceId": null,
      "facilityReferralSourceId": 40,
      "clientId": 100093,
      "facilityReferralSourceName": "Facility Level Test",
      "clientReferralSourceName": ""
    },
    "compareBest": false,
    "showCleared": true,
    "facilityCensus": 50
  }
}

const notUsingPlanYearCrossOverPfr = {
  "lengthOfStay": 27,
  "lengthOfStayCovered": 27,
  "lengthOfStayUnCovered": 0,
  "coveredCharges": 12695,
  "unCoveredCharges": 0,
  "netPFR": 1899.5,
  "subtotalPFR": 1899.5,
  "totalSurcharges": 0,
  "totalPFR": 1899.5,
  "scholarshipAdjustedSubtotalPFR": 0,
  "scholarshipAdjustedSurcharge": 0,
  "scholarshipAdjustedTotalPFR": 0,
  "coveredSvcsPfr": 1899.5,
  "patientTotalCoPays": 0,
  "patientTotalCoInsurance": 1199.5,
  "remainingDeductible": 0,
  "deductible": 700,
  "deductibleSpent": 700,
  "oopMax": 10000,
  "remainingOopMax": 5100.5,
  "includeOOPmax": true
}

const notUsingPlanYearCrossOverEstimateWithAssistance = {
  "isActive": true,
  "description": "",
  "selectedPFRName": "Financial Assistance PFR",
  "totalEstimatedPfr": 1899.5,
  "priorCareAdjustmentPfr": 1899.5,
  "crossoverAdjustmentPfr": 1899.5,
  "financialAssistanceAdjustmentPfr": 569.8500000000001,
  "client": {
    "clientName": "Square Medical Group",
    "clientId": 100093
  },
  "facility": {
    "facilityId": 100121,
    "facilityName": "SMG "
  },
  "serviceLevel": "inpatient",
  "quoteMethod": "avglos",
  "admissionDate": "Fri May 17 2024",
  "selectedLevelsOfCareFacilityType": "selected",
  "selectedLevelsOfCare": [
    {
      "facilityLevelOfCareId": 3,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 3,
      "facilityLevelOfCareCode": "123-4222",
      "facilityLevelOfCareName": "Residential 2",
      "sortOrder": 1,
      "perDiemOperatingCost": 8000,
      "minRevenueAmount": 11000,
      "minRevenueFlatRate": true,
      "facilityLocRlos": {
        "losDays": 30,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 3,
        "facilityLocRlosId": 1
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "facilityPayorLocRateLosId": 1,
        "facilityLevelOfCareId": 3,
        "facilityPayorPlanId": 1,
        "clientFacilityId": 100121,
        "effectiveDate": "2023-01-01",
        "pdrRate": 385,
        "losDays": 7,
        "entryType": "payer",
        "isCovered": true,
        "cfgPayorPlanId": 1
      },
      "vobClassificationId": 1,
      "thirdPartyAverageInnLos": 21,
      "thirdPartyAverageInnPdr": 800,
      "thirdPartyAverageOnnLos": 21,
      "thirdPartyAverageOnnPdr": 800,
      "cfgLocType": 0,
      "manualRatesLos": {
        "pdrRate": 385,
        "losDays": 0
      },
      "scaRatesLos": {
        "pdrRate": 0,
        "losDays": 0
      },
      "selectedRateLos": {
        "pdrRate": 385,
        "losDays": 7
      }
    },
    {
      "facilityLevelOfCareId": 5427,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 8,
      "facilityLevelOfCareCode": "H0037",
      "facilityLevelOfCareName": "ED - PHP",
      "sortOrder": 8,
      "perDiemOperatingCost": 500,
      "minRevenueAmount": 600,
      "minRevenueFlatRate": false,
      "facilityLocRlos": {
        "losDays": 2,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 5427,
        "facilityLocRlosId": 904
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "facilityPayorLocRateLosId": 7434,
        "facilityLevelOfCareId": 5427,
        "facilityPayorPlanId": 1,
        "clientFacilityId": 100121,
        "effectiveDate": "2024-01-01",
        "pdrRate": 500,
        "losDays": 20,
        "entryType": "",
        "isCovered": true,
        "cfgPayorPlanId": 1
      },
      "vobClassificationId": 4,
      "thirdPartyAverageInnLos": 20,
      "thirdPartyAverageInnPdr": 350,
      "thirdPartyAverageOnnLos": 20,
      "thirdPartyAverageOnnPdr": 350,
      "cfgLocType": 0,
      "manualRatesLos": {
        "pdrRate": 500,
        "losDays": 0
      },
      "scaRatesLos": {
        "pdrRate": 0,
        "losDays": 0
      },
      "selectedRateLos": {
        "pdrRate": 500,
        "losDays": 20
      }
    }
  ],
  "hasPriorCare": false,
  "hasFinancialAssistance": true,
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
    "isValid": true,
    "inValidReason": "",
    "houseHoldSize": 3,
    "patientIncomeExpenses": {
      "income": 4000,
      "expenses": 3000,
      "incomeSources": [
        "wagesAndEarnings"
      ]
    },
    "scholarshipName": "Level 4 Scholarship",
    "natlPovertyThreshold": 25820,
    "clientFplApprovalThreshold": 100,
    "clientIncomeExpenseThreshold": 50,
    "capacityToPayScore": 8,
    "incomeVerificationScore": 6,
    "disposableIncome": 71.2756,
    "retirementIncome": 14.4735,
    "businessIncome": 0.7825,
    "avgWealthIncome": 1.3203,
    "scholarshipPercentage": 0.7,
    "qualifiesForAssistance": true
  },
  "planYearCrossover": {
    "hasPlanYearCrossover": true,
    "crossoverDays": 24,
    "usingPlanYearCrossoverPfr": false,
    "planYearCrossoverConfirmed": true
  },
  "finPay": {},
  "crmPrefilledLoC": [],
  "riskAssessmentForm": {
    "isValid": true,
    "facility": {
      "facilityId": 100121,
      "facilityName": "SMG "
    },
    "facilityIds": [
      100121,
      104055,
      104056,
      104057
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
      "facilityId": 100121,
      "clientReferralSourceId": null,
      "facilityReferralSourceId": 40,
      "clientId": 100093,
      "facilityReferralSourceName": "Facility Level Test",
      "clientReferralSourceName": ""
    },
    "compareBest": false,
    "showCleared": true,
    "facilityCensus": 50
  }
}

const notUsingPlanYearCrossOverPfrWithAssistance = {
  "lengthOfStay": 27,
  "lengthOfStayCovered": 27,
  "lengthOfStayUnCovered": 0,
  "coveredCharges": 12695,
  "unCoveredCharges": 0,
  "netPFR": 1899.5,
  "subtotalPFR": 1899.5,
  "totalSurcharges": 0,
  "totalPFR": 1899.5,
  "scholarshipAdjustedSubtotalPFR": 569.8500000000001,
  "scholarshipAdjustedSurcharge": 0,
  "scholarshipAdjustedTotalPFR": 569.8500000000001,
  "coveredSvcsPfr": 1899.5,
  "patientTotalCoPays": 0,
  "patientTotalCoInsurance": 1199.5,
  "remainingDeductible": 0,
  "deductible": 700,
  "deductibleSpent": 700,
  "oopMax": 10000,
  "remainingOopMax": 5100.5,
  "includeOOPmax": true
}

const planYearCrossOverEstimateWithAssistance = {
  "isActive": true,
  "description": "",
  "selectedPFRName": "Financial Assistance PFR",
  "totalEstimatedPfr": 1899.5,
  "priorCareAdjustmentPfr": 1899.5,
  "crossoverAdjustmentPfr": 2782.5,
  "financialAssistanceAdjustmentPfr": 834.7500000000002,
  "client": {
    "clientName": "Square Medical Group",
    "clientId": 100093
  },
  "facility": {
    "facilityId": 100121,
    "facilityName": "SMG "
  },
  "serviceLevel": "inpatient",
  "quoteMethod": "avglos",
  "admissionDate": "Fri May 17 2024",
  "selectedLevelsOfCareFacilityType": "selected",
  "selectedLevelsOfCare": [
    {
      "facilityLevelOfCareId": 3,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 3,
      "facilityLevelOfCareCode": "123-4222",
      "facilityLevelOfCareName": "Residential 2",
      "sortOrder": 1,
      "perDiemOperatingCost": 8000,
      "minRevenueAmount": 11000,
      "minRevenueFlatRate": true,
      "facilityLocRlos": {
        "losDays": 30,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 3,
        "facilityLocRlosId": 1
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "facilityPayorLocRateLosId": 1,
        "facilityLevelOfCareId": 3,
        "facilityPayorPlanId": 1,
        "clientFacilityId": 100121,
        "effectiveDate": "2023-01-01",
        "pdrRate": 385,
        "losDays": 7,
        "entryType": "payer",
        "isCovered": true,
        "cfgPayorPlanId": 1
      },
      "vobClassificationId": 1,
      "thirdPartyAverageInnLos": 21,
      "thirdPartyAverageInnPdr": 800,
      "thirdPartyAverageOnnLos": 21,
      "thirdPartyAverageOnnPdr": 800,
      "cfgLocType": 0,
      "manualRatesLos": {
        "pdrRate": 385,
        "losDays": 0
      },
      "scaRatesLos": {
        "pdrRate": 0,
        "losDays": 0
      },
      "selectedRateLos": {
        "pdrRate": 385,
        "losDays": 7
      }
    },
    {
      "facilityLevelOfCareId": 5427,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 8,
      "facilityLevelOfCareCode": "H0037",
      "facilityLevelOfCareName": "ED - PHP",
      "sortOrder": 8,
      "perDiemOperatingCost": 500,
      "minRevenueAmount": 600,
      "minRevenueFlatRate": false,
      "facilityLocRlos": {
        "losDays": 2,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 5427,
        "facilityLocRlosId": 904
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "facilityPayorLocRateLosId": 7434,
        "facilityLevelOfCareId": 5427,
        "facilityPayorPlanId": 1,
        "clientFacilityId": 100121,
        "effectiveDate": "2024-01-01",
        "pdrRate": 500,
        "losDays": 20,
        "entryType": "",
        "isCovered": true,
        "cfgPayorPlanId": 1
      },
      "vobClassificationId": 4,
      "thirdPartyAverageInnLos": 20,
      "thirdPartyAverageInnPdr": 350,
      "thirdPartyAverageOnnLos": 20,
      "thirdPartyAverageOnnPdr": 350,
      "cfgLocType": 0,
      "manualRatesLos": {
        "pdrRate": 500,
        "losDays": 0
      },
      "scaRatesLos": {
        "pdrRate": 0,
        "losDays": 0
      },
      "selectedRateLos": {
        "pdrRate": 500,
        "losDays": 20
      }
    }
  ],
  "hasPriorCare": false,
  "hasFinancialAssistance": true,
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
    "isValid": true,
    "inValidReason": "",
    "houseHoldSize": 3,
    "patientIncomeExpenses": {
      "income": 4000,
      "expenses": 3000,
      "incomeSources": [
        "wagesAndEarnings"
      ]
    },
    "scholarshipName": "Level 4 Scholarship",
    "natlPovertyThreshold": 25820,
    "clientFplApprovalThreshold": 100,
    "clientIncomeExpenseThreshold": 50,
    "capacityToPayScore": 8,
    "incomeVerificationScore": 6,
    "disposableIncome": 71.2756,
    "retirementIncome": 14.4735,
    "businessIncome": 0.7825,
    "avgWealthIncome": 1.3203,
    "scholarshipPercentage": 0.7,
    "qualifiesForAssistance": true
  },
  "planYearCrossover": {
    "hasPlanYearCrossover": true,
    "crossoverDays": 24,
    "usingPlanYearCrossoverPfr": true,
    "planYearCrossoverConfirmed": true
  },
  "finPay": {},
  "crmPrefilledLoC": [],
  "riskAssessmentForm": {
    "isValid": true,
    "facility": {
      "facilityId": 100121,
      "facilityName": "SMG "
    },
    "facilityIds": [
      100121,
      104055,
      104056,
      104057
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
      "facilityId": 100121,
      "clientReferralSourceId": null,
      "facilityReferralSourceId": 32,
      "clientId": 100093,
      "facilityReferralSourceName": "Facility Referral sources",
      "clientReferralSourceName": ""
    },
    "compareBest": false,
    "showCleared": true,
    "facilityCensus": 50
  }
}

const planYearCrossOverPfrSummaryWithAssistance = {
  "lengthOfStay": 27,
  "lengthOfStayCovered": 27,
  "lengthOfStayUnCovered": 0,
  "coveredCharges": 12695,
  "unCoveredCharges": 0,
  "netPFR": 1899.5,
  "subtotalPFR": 1899.5,
  "totalSurcharges": 0,
  "totalPFR": 1899.5,
  "scholarshipAdjustedSubtotalPFR": 569.8500000000001,
  "scholarshipAdjustedSurcharge": 0,
  "scholarshipAdjustedTotalPFR": 569.8500000000001,
  "coveredSvcsPfr": 1899.5,
  "patientTotalCoPays": 0,
  "patientTotalCoInsurance": 1199.5,
  "remainingDeductible": 0,
  "deductible": 700,
  "deductibleSpent": 700,
  "oopMax": 10000,
  "remainingOopMax": 5100.5,
  "includeOOPmax": true
}

describe("Calculate estimated insurance value", () => {
  describe("Prior care adjuste pfr", () => {
    test("Calculates correctly - coveredCharges: 12695 netPFR: 1269.5", () => {
        const {eiv} = riskAssessmentUtils.calcPfrEiv(vob, priorCareEstimate, priorCarePfrSummary)
        expect(eiv).toEqual(11425.5)
    })
  })

  describe("Cross Over", () => {
    test("Plan Year Crossover pfr", () => {
        // current policy covered charges: 1327.50
        // next policy covered charges:    10620

        // current policy netPFR:          820.5
        // next policy netPFR:             1962
        // (1327.50 + 10620) - (820.50 + 1962) = 9165
        const {eiv} = riskAssessmentUtils.calcPfrEiv(vob, planYearCrossOverEstimate, planYearCrossOverPfrSummary)
        expect(eiv).toEqual(9165)
    })
  
    test("Not using Plan Year Crossover pfr - coveredCharges: 12695 netPFR: 1899.5", () => {
        const {eiv} = riskAssessmentUtils.calcPfrEiv(vob, notUsingPlanYearCrossOverEstimate, notUsingPlanYearCrossOverPfr)
        expect(eiv).toEqual(10795.5)
    })
  })

  describe("Financial Assistance pfr", () => {
    test("Plan Year Crossover pfr", () => {
      // covered charges 12695
      // scholorship Percent 0.7
      // total pfr nextPolicyFinancialSummary.totalPFR + currentPolicyFinancialSummary.totalPFR
      // pfr amount (2782.50 * 0.7) = 1947.75
      // (12695 * 0.7) - 1947.75 = 6938.75 
      const {eiv} = riskAssessmentUtils.calcPfrEiv(vob, planYearCrossOverEstimateWithAssistance, planYearCrossOverPfrSummaryWithAssistance)
      expect(eiv).toEqual(6938.75)
    })

    test("Not using Plan Year Crossover pfr", () => {
      // covered charges 12695
      // scholorship Percent 0.7
      // total pfr 1899.50
      // pfr amount (1899.50 * 0.7) = 1329.65
      // (12695 * 0.7) - 1329.65 = 7556.85
        const {eiv} = riskAssessmentUtils.calcPfrEiv(vob, notUsingPlanYearCrossOverEstimateWithAssistance, notUsingPlanYearCrossOverPfrWithAssistance)
        expect(eiv).toEqual(7556.85)
    }) 
  })
})