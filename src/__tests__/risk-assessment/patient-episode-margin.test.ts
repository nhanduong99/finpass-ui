import { riskAssessmentUtils } from "src/admissions-advisor/utils/risk-assessment-utils";

const estimate = {
    "isActive": true,
    "description": "",
    "selectedPFRName": "Total Estimated PFR",
    "totalEstimatedPfr": 1899.5,
    "priorCareAdjustmentPfr": 1899.5,
    "crossoverAdjustmentPfr": 0,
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
    "admissionDate": "Mon May 20 2024",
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
      "crossoverDays": 27,
      "usingPlanYearCrossoverPfr": false,
      "planYearCrossoverConfirmed": false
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

const clientLevelsOfCare = [
    {
      "facilityLevelOfCareId": 5352,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 1128,
      "facilityLevelOfCareCode": "A001",
      "facilityLevelOfCareName": "Admission Assessment (3%)",
      "sortOrder": 24,
      "perDiemOperatingCost": 0,
      "minRevenueAmount": 0,
      "minRevenueFlatRate": true,
      "facilityLocRlos": {
        "losDays": 1,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 5352,
        "facilityLocRlosId": 865
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "facilityPayorLocRateLosId": 5930,
        "facilityLevelOfCareId": 5352,
        "facilityPayorPlanId": 1,
        "clientFacilityId": 100121,
        "effectiveDate": "2023-01-01",
        "pdrRate": 0.03,
        "losDays": 0,
        "entryType": "payer",
        "isCovered": false,
        "cfgPayorPlanId": 1
      },
      "vobClassificationId": 5,
      "thirdPartyAverageInnLos": 1,
      "thirdPartyAverageInnPdr": 1000,
      "thirdPartyAverageOnnLos": 1,
      "thirdPartyAverageOnnPdr": 1000 
    },
    {
      "facilityLevelOfCareId": 5430,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 5353,
      "facilityLevelOfCareCode": "H0014",
      "facilityLevelOfCareName": "Ambulatory Detox (Alcohol/Benzodiazepines) - Day 1",
      "sortOrder": 25,
      "perDiemOperatingCost": 10,
      "minRevenueAmount": 10,
      "minRevenueFlatRate": false,
      "facilityLocRlos": {
        "losDays": 10,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 5430,
        "facilityLocRlosId": 907
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      }
    },
    {
      "facilityLevelOfCareId": 5477,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 2,
      "facilityLevelOfCareCode": "H0014",
      "facilityLevelOfCareName": "Ambulatory Detox (Alcohol/Benzodiazepines) - Day 1",
      "sortOrder": 999,
      "perDiemOperatingCost": 0,
      "minRevenueAmount": 0,
      "minRevenueFlatRate": false,
      "facilityLocRlos": {
        "losDays": 0
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      },
      "vobClassificationId": 1,
      "thirdPartyAverageInnLos": 1,
      "thirdPartyAverageInnPdr": 1000,
      "thirdPartyAverageOnnLos": 1,
      "thirdPartyAverageOnnPdr": 1000
    },
    {
      "facilityLevelOfCareId": 5432,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 5358,
      "facilityLevelOfCareCode": "H0017",
      "facilityLevelOfCareName": "ED - IOP",
      "sortOrder": 30,
      "perDiemOperatingCost": 2,
      "minRevenueAmount": 2,
      "minRevenueFlatRate": false,
      "facilityLocRlos": null,
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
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
      "thirdPartyAverageOnnPdr": 350
    },
    {
      "facilityLevelOfCareId": 5433,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 5362,
      "facilityLevelOfCareCode": "H0015 Per Diem",
      "facilityLevelOfCareName": "IOP Per Diem ",
      "sortOrder": 31,
      "perDiemOperatingCost": 125,
      "minRevenueAmount": 250,
      "minRevenueFlatRate": false,
      "facilityLocRlos": null,
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      }
    },
    {
      "facilityLevelOfCareId": 5431,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 5357,
      "facilityLevelOfCareCode": "H0016",
      "facilityLevelOfCareName": "MH - IOP",
      "sortOrder": 29,
      "perDiemOperatingCost": 10,
      "minRevenueAmount": 10,
      "minRevenueFlatRate": false,
      "facilityLocRlos": null,
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      }
    },
    {
      "facilityLevelOfCareId": 5436,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 5355,
      "facilityLevelOfCareCode": "H0036",
      "facilityLevelOfCareName": "MH - PHP Steve",
      "sortOrder": 41,
      "perDiemOperatingCost": 20,
      "minRevenueAmount": 10,
      "minRevenueFlatRate": false,
      "facilityLocRlos": null,
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      }
    },
    {
      "facilityLevelOfCareId": 5428,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 5382,
      "facilityLevelOfCareCode": "90847",
      "facilityLevelOfCareName": "OP - Family",
      "sortOrder": 9,
      "perDiemOperatingCost": 100,
      "minRevenueAmount": 100,
      "minRevenueFlatRate": true,
      "facilityLocRlos": {
        "losDays": 100,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 5428,
        "facilityLocRlosId": 905
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      }
    },
    {
      "facilityLevelOfCareId": 5434,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 5364,
      "facilityLevelOfCareCode": "90853",
      "facilityLevelOfCareName": "OP - Group / GOP (Psychotherapy - 60 mins)",
      "sortOrder": 33,
      "perDiemOperatingCost": 10,
      "minRevenueAmount": 10,
      "minRevenueFlatRate": false,
      "facilityLocRlos": null,
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      }
    },
    {
      "facilityLevelOfCareId": 5435,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 5376,
      "facilityLevelOfCareCode": "90832",
      "facilityLevelOfCareName": "OP - Individual (Psychotherapy - 30 mins)",
      "sortOrder": 38,
      "perDiemOperatingCost": 0,
      "minRevenueAmount": 0,
      "minRevenueFlatRate": false,
      "facilityLocRlos": {
        "losDays": 89,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 5435,
        "facilityLocRlosId": 908
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      }
    },
    {
      "facilityLevelOfCareId": 5437,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 17,
      "facilityLevelOfCareCode": "90834",
      "facilityLevelOfCareName": "OP - Individual (Psychotherapy - 45 mins)",
      "sortOrder": 700,
      "perDiemOperatingCost": 500,
      "minRevenueAmount": 1000,
      "minRevenueFlatRate": false,
      "facilityLocRlos": {
        "losDays": 4,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 5437,
        "facilityLocRlosId": 909
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "facilityPayorLocRateLosId": 7435,
        "facilityLevelOfCareId": 5437,
        "facilityPayorPlanId": 1,
        "clientFacilityId": 100121,
        "effectiveDate": "2024-01-01",
        "pdrRate": 100,
        "losDays": 4,
        "entryType": "",
        "isCovered": true,
        "cfgPayorPlanId": 1
      },
      "vobClassificationId": 2,
      "thirdPartyAverageInnLos": 12,
      "thirdPartyAverageInnPdr": 140,
      "thirdPartyAverageOnnLos": 12,
      "thirdPartyAverageOnnPdr": 140
    },
    {
      "facilityLevelOfCareId": 5429,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 5383,
      "facilityLevelOfCareCode": "99214",
      "facilityLevelOfCareName": "OP - Level 4",
      "sortOrder": 23,
      "perDiemOperatingCost": 500,
      "minRevenueAmount": 50,
      "minRevenueFlatRate": true,
      "facilityLocRlos": {
        "losDays": 500,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 5429,
        "facilityLocRlosId": 906
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      }
    },
    {
      "facilityLevelOfCareId": 4,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 4,
      "facilityLevelOfCareCode": "1002 MH / H0018 MH",
      "facilityLevelOfCareName": "Rehab",
      "sortOrder": 100,
      "perDiemOperatingCost": 600,
      "minRevenueAmount": 700,
      "minRevenueFlatRate": false,
      "facilityLocRlos": {
        "losDays": 3,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 4,
        "facilityLocRlosId": 2
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "facilityPayorLocRateLosId": 2,
        "facilityLevelOfCareId": 4,
        "facilityPayorPlanId": 1,
        "clientFacilityId": 100121,
        "effectiveDate": "2023-01-01",
        "pdrRate": 300,
        "losDays": 30,
        "entryType": "payer",
        "isCovered": true,
        "cfgPayorPlanId": 1
      },
      "vobClassificationId": 3,
      "thirdPartyAverageInnLos": 21,
      "thirdPartyAverageInnPdr": 800,
      "thirdPartyAverageOnnLos": 21,
      "thirdPartyAverageOnnPdr": 800
    },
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
      "thirdPartyAverageOnnPdr": 800
    }
  ]

  const clientLevelsOfCareZeroPerDiem = [
    {
      "facilityLevelOfCareId": 5352,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 1128,
      "facilityLevelOfCareCode": "A001",
      "facilityLevelOfCareName": "Admission Assessment (3%)",
      "sortOrder": 24,
      "perDiemOperatingCost": 0,
      "minRevenueAmount": 0,
      "minRevenueFlatRate": true,
      "facilityLocRlos": {
        "losDays": 1,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 5352,
        "facilityLocRlosId": 865
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "facilityPayorLocRateLosId": 5930,
        "facilityLevelOfCareId": 5352,
        "facilityPayorPlanId": 1,
        "clientFacilityId": 100121,
        "effectiveDate": "2023-01-01",
        "pdrRate": 0.03,
        "losDays": 0,
        "entryType": "payer",
        "isCovered": false,
        "cfgPayorPlanId": 1
      },
      "vobClassificationId": 5,
      "thirdPartyAverageInnLos": 1,
      "thirdPartyAverageInnPdr": 1000,
      "thirdPartyAverageOnnLos": 1,
      "thirdPartyAverageOnnPdr": 1000 
    },
    {
      "facilityLevelOfCareId": 5430,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 5353,
      "facilityLevelOfCareCode": "H0014",
      "facilityLevelOfCareName": "Ambulatory Detox (Alcohol/Benzodiazepines) - Day 1",
      "sortOrder": 25,
      "perDiemOperatingCost": 0,
      "minRevenueAmount": 10,
      "minRevenueFlatRate": false,
      "facilityLocRlos": {
        "losDays": 10,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 5430,
        "facilityLocRlosId": 907
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      }
    },
    {
      "facilityLevelOfCareId": 5477,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 2,
      "facilityLevelOfCareCode": "H0014",
      "facilityLevelOfCareName": "Ambulatory Detox (Alcohol/Benzodiazepines) - Day 1",
      "sortOrder": 999,
      "perDiemOperatingCost": 0,
      "minRevenueAmount": 0,
      "minRevenueFlatRate": false,
      "facilityLocRlos": {
        "losDays": 0
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      },
      "vobClassificationId": 1,
      "thirdPartyAverageInnLos": 1,
      "thirdPartyAverageInnPdr": 1000,
      "thirdPartyAverageOnnLos": 1,
      "thirdPartyAverageOnnPdr": 1000
    },
    {
      "facilityLevelOfCareId": 5432,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 5358,
      "facilityLevelOfCareCode": "H0017",
      "facilityLevelOfCareName": "ED - IOP",
      "sortOrder": 30,
      "perDiemOperatingCost": 0,
      "minRevenueAmount": 2,
      "minRevenueFlatRate": false,
      "facilityLocRlos": null,
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      }
    },
    {
      "facilityLevelOfCareId": 5427,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 8,
      "facilityLevelOfCareCode": "H0037",
      "facilityLevelOfCareName": "ED - PHP",
      "sortOrder": 8,
      "perDiemOperatingCost": 0,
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
      "thirdPartyAverageOnnPdr": 350
    },
    {
      "facilityLevelOfCareId": 5433,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 5362,
      "facilityLevelOfCareCode": "H0015 Per Diem",
      "facilityLevelOfCareName": "IOP Per Diem ",
      "sortOrder": 31,
      "perDiemOperatingCost": 0,
      "minRevenueAmount": 250,
      "minRevenueFlatRate": false,
      "facilityLocRlos": null,
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      }
    },
    {
      "facilityLevelOfCareId": 5431,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 5357,
      "facilityLevelOfCareCode": "H0016",
      "facilityLevelOfCareName": "MH - IOP",
      "sortOrder": 29,
      "perDiemOperatingCost": 0,
      "minRevenueAmount": 10,
      "minRevenueFlatRate": false,
      "facilityLocRlos": null,
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      }
    },
    {
      "facilityLevelOfCareId": 5436,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 5355,
      "facilityLevelOfCareCode": "H0036",
      "facilityLevelOfCareName": "MH - PHP Steve",
      "sortOrder": 41,
      "perDiemOperatingCost": 0,
      "minRevenueAmount": 10,
      "minRevenueFlatRate": false,
      "facilityLocRlos": null,
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      }
    },
    {
      "facilityLevelOfCareId": 5428,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 5382,
      "facilityLevelOfCareCode": "90847",
      "facilityLevelOfCareName": "OP - Family",
      "sortOrder": 9,
      "perDiemOperatingCost": 0,
      "minRevenueAmount": 100,
      "minRevenueFlatRate": true,
      "facilityLocRlos": {
        "losDays": 100,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 5428,
        "facilityLocRlosId": 905
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      }
    },
    {
      "facilityLevelOfCareId": 5434,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 5364,
      "facilityLevelOfCareCode": "90853",
      "facilityLevelOfCareName": "OP - Group / GOP (Psychotherapy - 60 mins)",
      "sortOrder": 33,
      "perDiemOperatingCost": 0,
      "minRevenueAmount": 10,
      "minRevenueFlatRate": false,
      "facilityLocRlos": null,
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      }
    },
    {
      "facilityLevelOfCareId": 5435,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 5376,
      "facilityLevelOfCareCode": "90832",
      "facilityLevelOfCareName": "OP - Individual (Psychotherapy - 30 mins)",
      "sortOrder": 38,
      "perDiemOperatingCost": 0,
      "minRevenueAmount": 0,
      "minRevenueFlatRate": false,
      "facilityLocRlos": {
        "losDays": 89,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 5435,
        "facilityLocRlosId": 908
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      }
    },
    {
      "facilityLevelOfCareId": 5437,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 17,
      "facilityLevelOfCareCode": "90834",
      "facilityLevelOfCareName": "OP - Individual (Psychotherapy - 45 mins)",
      "sortOrder": 700,
      "perDiemOperatingCost": 0,
      "minRevenueAmount": 1000,
      "minRevenueFlatRate": false,
      "facilityLocRlos": {
        "losDays": 4,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 5437,
        "facilityLocRlosId": 909
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "facilityPayorLocRateLosId": 7435,
        "facilityLevelOfCareId": 5437,
        "facilityPayorPlanId": 1,
        "clientFacilityId": 100121,
        "effectiveDate": "2024-01-01",
        "pdrRate": 100,
        "losDays": 4,
        "entryType": "",
        "isCovered": true,
        "cfgPayorPlanId": 1
      },
      "vobClassificationId": 2,
      "thirdPartyAverageInnLos": 12,
      "thirdPartyAverageInnPdr": 140,
      "thirdPartyAverageOnnLos": 12,
      "thirdPartyAverageOnnPdr": 140
    },
    {
      "facilityLevelOfCareId": 5429,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 5383,
      "facilityLevelOfCareCode": "99214",
      "facilityLevelOfCareName": "OP - Level 4",
      "sortOrder": 23,
      "perDiemOperatingCost": 0,
      "minRevenueAmount": 50,
      "minRevenueFlatRate": true,
      "facilityLocRlos": {
        "losDays": 500,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 5429,
        "facilityLocRlosId": 906
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "effectiveDate": "",
        "isCovered": false,
        "pdrRate": 0,
        "losDays": 0,
        "entryType": ""
      }
    },
    {
      "facilityLevelOfCareId": 4,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 4,
      "facilityLevelOfCareCode": "1002 MH / H0018 MH",
      "facilityLevelOfCareName": "Rehab",
      "sortOrder": 100,
      "perDiemOperatingCost": 0,
      "minRevenueAmount": 700,
      "minRevenueFlatRate": false,
      "facilityLocRlos": {
        "losDays": 3,
        "clientFacilityId": 100121,
        "facilityLevelOfCareId": 4,
        "facilityLocRlosId": 2
      },
      "facilityName": "SMG ",
      "facilityPayorLocRateLos": {
        "facilityPayorLocRateLosId": 2,
        "facilityLevelOfCareId": 4,
        "facilityPayorPlanId": 1,
        "clientFacilityId": 100121,
        "effectiveDate": "2023-01-01",
        "pdrRate": 300,
        "losDays": 30,
        "entryType": "payer",
        "isCovered": true,
        "cfgPayorPlanId": 1
      },
      "vobClassificationId": 3,
      "thirdPartyAverageInnLos": 21,
      "thirdPartyAverageInnPdr": 800,
      "thirdPartyAverageOnnLos": 21,
      "thirdPartyAverageOnnPdr": 800
    },
    {
      "facilityLevelOfCareId": 3,
      "clientFacilityId": 100121,
      "cfgLevelOfCareId": 3,
      "facilityLevelOfCareCode": "123-4222",
      "facilityLevelOfCareName": "Residential 2",
      "sortOrder": 1,
      "perDiemOperatingCost": 0,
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
      "thirdPartyAverageOnnPdr": 800
    }
  ]

describe("Patient Episode Margin", () => {
    test("Calculate Operating Costs By Facility", () => {
      const operatingFacilityCosts = riskAssessmentUtils.calcOperatingCostsByFacility(100000, 125, 50, 76, 27)
      expect(operatingFacilityCosts).toEqual(892.8)
    })
    
    describe("Calculate Operating Costs by LOCs", () => {
        test("In Patient with Variable Cost percentage", () => {
            const operatingFacilityCosts = riskAssessmentUtils.calcOperatingCostsByLevelOfCare(50, estimate, clientLevelsOfCare, true, 76)
            expect(operatingFacilityCosts).toEqual(100320)

        })

        test("In Patient no Variable Cost percentage", () => {
            const operatingFacilityCosts = riskAssessmentUtils.calcOperatingCostsByLevelOfCare(50, estimate, clientLevelsOfCare, true, null)
            expect(operatingFacilityCosts).toEqual(132000)
        })

        test("In Patient with Variable Cost percentage no perdiem", () => {
            const operatingFacilityCosts = riskAssessmentUtils.calcOperatingCostsByLevelOfCare(50, estimate, clientLevelsOfCareZeroPerDiem, true, 76)
            expect(operatingFacilityCosts).toEqual(0)

        })

        test("Out Patient with Variable Cost percentage", () => {
            const operatingFacilityCosts = riskAssessmentUtils.calcOperatingCostsByLevelOfCare(50, estimate, clientLevelsOfCare, false, 76)
            expect(operatingFacilityCosts).toEqual(100320)
        })

        test("Out Patient no Variable Cost percentage", () => {
            const operatingFacilityCosts = riskAssessmentUtils.calcOperatingCostsByLevelOfCare(50, estimate, clientLevelsOfCare, false, null)
            expect(operatingFacilityCosts).toEqual(132000)
        })

        test("Out Patient with Variable Cost percentage no perdium", () => {
            const operatingFacilityCosts = riskAssessmentUtils.calcOperatingCostsByLevelOfCare(50, estimate, clientLevelsOfCareZeroPerDiem, false, 76)
            expect(operatingFacilityCosts).toEqual(0)
        })
    })
})