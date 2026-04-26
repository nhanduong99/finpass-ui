

export const getSalesforcePatientRecordResponse = {
  "clientId": 100086,
  "clientsPatientAccountId": "001Db000017CT68IAD",
  "clientsPatientIOCId": "500Db00000HptfcIAC",
  "facilityId": 109908,
  "smsConsent": true,
  "timingRisk": {
    "timingRiskId": 1
  },
  "typeOfCare": {
    "typeOfCareId": 1
  },
  "workflow": {
    "workflowId": 2,
    "workflowStatus": {
      "workflowStatusId": 20
    },
    "workflowSubStatus": {
      "workflowSubStatusId": 7
    }
  },
  "patientNotes": [
    {
      "noteDt": null
    }
  ],
  "patient": {
    "contact": {
      "birthDate": "1981-10-19T00:00:00.000Z",
      "firstName": "Lester",
      "lastName": "Cypress",
      "primaryAddress": {
        "addressType": "Primary",
        "city": "Galloway",
        "state": {
          "stateId": 31,
          "stateCode": "NJ"
        },
        "streetAddress1": "16 West McKinley Avenue",
        "zipCode": "08205"
      },
      "primPhoneNum": "6095534826",
      "primPhoneType": "home",
      "secPhoneType": "mobile"
    },
    "clientId": 100086,
    "patientStatus": "NEW"
  },
  "vob": {

    "inNetwDeductible": 2,
    "inNetwDeductibleRemaining": 2,
    "inNetwFamilyDeductible": 2,
    "inNetwFamilyDeductibleRemaining": 2,

    "inNetwOopIncluded": true,

    "inNetwFamilyOopMax": 2,
    "inNetwFamilyOopMaxRemaining": 2,
    "inNetwOopMax": 2,
    "inNetwOopMaxRemaining": 2,

    "ooNetwDeductible": 2,
    "ooNetwDeductibleRemaining": 2,
    "ooNetwFamilyDeductibleRemaining": 2,

    "ooNetwOopIncluded": true,

    "ooNetwOopMax": 2,
    "ooNetwOopMaxRemaining": 2,
    "ooNetwFamilyOopMax": 2,
    "ooNetwFamilyOopMaxRemaining": 2,

    "policyNum": "1234",
    "groupNum": "1234",
    "activePolicy": true,
    "policyBeginDate": "2024-01-01",
    "policyEndDate": "2024-12-31",

    "ooNetwFamilyDeductible": 2,
    "digitalVerificationMethod": "manual",
    "payer": {
      "payerName": "Aetna",
      "inNetwork": false
    },
    "plan": {},

    "inNetwVobClassifications": [
      {
        "classificationName": "Substance Abuse Facility - Inpatient",
        "copayType": "no",
        "coPay": 5,
        "coInsurance": 5,
        "maxDays": 15
      }
    ],
    "ooNetwVobClassifications": [
      {
        "classificationName": "Substance Abuse Facility - Inpatient",
        "copayType": "no",
        "coPay": 5,
        "coInsurance": 5,
        "maxDays": 15
      }
    ],
    "comments": [
      {
        "comment": "VOB Approved?: undefined\n Payor: undefined Payor Code: undefined\n Co-pays: undefined Co-insurance: undefined\n Copay Info: undefined\n Coverage Network: undefined"
      }
    ]
  },
  "patientInsurance": [
    {
      "groupNumber": "8911",
      "insuranceCompanyName": "Golden Shield",
      "insurancePlanName": "Platinum Plan",
      "isInNetwork": true,
      "policyNumber": "8911",
      "OONRemainingOOPMaxAmt": 3,
      "OONRemDeductibleAmt": 3,
      "OONDeductibleAmt": 3,
      "OONDeductibleIncInOOPMaxFl": true,
      "OONFamilyDeductibleAmt": 3,
      "OONFamilyOOPMaxAmt": 3,
      "OONFamilyRemainingOOPMaxAmt": 3,
      "OONFamilyRemDeductibleAmt": 3,
      "OONOOPMaxAmt": 3,
      "INNRemainingOOPMaxAmt": 3,
      "INNRemDeductibleAmt": 3,
      "INNDeductibleAmt": 3,
      "INNDeductibleIncInOOPMaxFl": true,
      "INNFamilyDeductibleAmt": 3,
      "INNFamilyOOPMaxAmt": 3,
      "INNFamilyRemainingOOPMaxAmt": 3,
      "INNFamilyRemDeductibleAmt": 3,
      "INNOOPMaxAmt": 3
    }
  ],
  "estimate": {
    "loc": [
      {
        "locName": "Detox",
        "locCode": "H0014"
      }
    ]
  }
}

export const createAdvisorPatientResponse = {
  "ormVersion": 0,
  "advisorPatientId": 9347,
  "firstName": "Lester",
  "lastName": "Cypress",
  "birthDate": "1981-10-19",
  "advisorPatientBody": {
    "primaryAddress": {
      "addressType": "Primary",
      "city": "Galloway",
      "state": {
        "stateId": 31,
        "stateCode": "NJ"
      },
      "streetAddress1": "16 West McKinley Avenue",
      "zipCode": "08205"
    },
    "phoneNumber": "6095534826"
  },
  "clientId": 100086,
  "createDt": "2024-04-08T17:56:07.076Z",
  "createUserId": "finpay-qa-admin@finpay.net",
  "fpPatientId": null,
  "middleName": null,
  "clientsPatientAccountId": null,
  "primaryPhoneNum": null,
  "lastUpdateUserId": null,
  "lastUpdateDt": null
}

export const createPatientResponse = {
  "advisorPatientId": 9347,
  "patientId": 135456,
  "contactId": 100086,
  "patientMasterId": null,
  "patientStatus": "NEW",
  "patientStatusDt": "2024-04-08T20:44:42.153Z",
  "createUserId": "finpay-qa-admin@finpay.net",
  "createDt": "2024-04-08T20:44:42.134Z",
  "lastUpdateUserId": null,
  "lastUpdateDt": null,
  "lastFunctionName": null,
  "clientId": 100086,
  "convRunNum": null,
  "contact": {
    "bankAccountNumber": null,
    "bankAccountName": null,
    "bankAccountRoutingNumber": null,
    "fullName": "Lester Cypress",
    "externalIdNotPresent": true,
    "contactId": 100086,
    "title": "-1",
    "firstName": "Lester",
    "middleName": "",
    "lastName": "Cypress",
    "email": null,
    "primPhoneNum": "6095534826",
    "primPhoneExtn": null,
    "secPhoneNum": "",
    "primPhoneType": "home",
    "secPhoneType": "mobile",
    "leaveVMFl": false,
    "smsConsentFl": false,
    "ssn": null,
    "ssnLast4": null,
    "birthDate": "1999-12-12",
    "externalId": null,
    "externalVerifyStatus": null,
    "randomUuid": null,
    "contactIncome": {
      "contactIncomeId": 140106,
      "contactId": 100086,
      "isEmployed": false,
      "yearlySalary": null,
      "employer": "",
      "yearsAtEmployer": null,
      "verificationScore": null,
      "capacityToPay": null,
      "disposableIncome": null,
      "retirementIncome": null,
      "businessIncome": null,
      "wealthIncome": null,
      "wagesAndEarnings": null
    },
    "primaryAddress": {
      "addressId": 174894,
      "streetAddress1": "16 West McKinley Avenue",
      "streetAddress2": "",
      "city": "Galloway",
      "zipCode": "08205",
      "zipCode4": "0",
      "addressType": "Primary",
      "state": {
        "stateId": 31,
        "stateCode": "NJ"
      }
    }
  }
}

export const createPatientEncounterResponse = {
  "patientEncounterId": 171329,
  "patientId": 135456,
  "clientId": 100086,
  "clientName": "RCA - UAT",
  "facilityId": 109923,
  "linkedUserId": null,
  "clientsPatientAccountId": "001Db000017CT68IAD",
  "clientsPatientIOCId": "500Db00000HptfcIAC",
  "instanceCreateDt": "2024-04-09T15:03:46.323Z",
  "levelOfCare": null,
  "pfrAmt": 0,
  "timingRisk": {
    "timingRiskId": 1,
    "timingRiskName": "Precare"
  },
  "payorRisk": {
    "payorRiskId": 1,
    "payorRiskName": "In Network"
  },
  "riskClass": {
    "riskClassId": 2,
    "riskClassName": "Risk Class 2: In Network High PFR"
  },
  "admissionDt": null,
  "dischargeDt": null,
  "pfrDiscount": null,
  "preDiscountPfrAmt": null,
  "totalSurchargeRate": null,
  "hasChampions": null,
  "iocStatus": null,
  "iocStatusDt": null,
  "capacityToPayId": null,
  "finClearanceStatus": "New",
  "finClearanceStatusDt": null,
  "vobDate": null,
  "workflow": {
    "workflowId": 2,
    "workflowName": "Preconverted",
    "workflowStatusDt": null,
    "workflowStatus": {
      "workflowStatusId": 20,
      "workflowStatusDesc": "Not Managed"
    },
    "workflowSubStatus": {
      "workflowSubStatusId": 7,
      "workflowSubStatusDesc": "None"
    }
  },
  "isLocked": false,
  "lastUpdateUserId": "finpay-qa-admin@finpay.net",
  "lastUpdateDt": "2024-04-09T15:03:46.322Z",
  "lockedByUserId": null,
  "patientInsurance": [],
  "patientChampion": [],
  "patientPaymentProgram": [],
  "patientDocument": [],
  "patientPfr": {
    "patientPfrId": null,
    "patientId": null,
    "patientEncounterId": null,
    "pfrAmt": null,
    "conversionDt": null,
    "patientLedgerId": null,
    "convRunNum": null
  },
  "patientStatus": null,
  "patientStatusDt": null,
  "isConverted": false,
  "lockRequestedById": null,
  "lockStatus": null,
  "convertUserId": null,
  "convertDt": null,
  "typeOfCare": {
    "typeOfCareId": null,
    "typeOfCare": null
  },
  "facilityName": "Raritan Bay",
  "paidToPatient": false,
  "client": {
    "clientName": "RCA - UAT",
    "pesScripts": []
  },
  "isRiskClassOverriden": false,
  "mceSent": false,
  "eceSent": false,
  "ormVersion": 0,
  "authorizationDocumentStatus": [],
  "extBillingPatientAccountId": null,
  "pfrEstimateId": 5547,
  "isWarmTransferCompleted": null,
  "loginVerified": null,
  "autoCalcEnabled": false
}

export const getSalesforcePatientRecordResponseWithMissingVOB = {
  "clientId": 100086,
  "clientsPatientAccountId": "001Db000017CT68IAD",
  "clientsPatientIOCId": "500Db00000HptfcIAC",
  "facilityId": 109908,
  "smsConsent": true,
  "timingRisk": {
    "timingRiskId": 1
  },
  "typeOfCare": {
    "typeOfCareId": 1
  },
  "workflow": {
    "workflowId": 2,
    "workflowStatus": {
      "workflowStatusId": 20
    },
    "workflowSubStatus": {
      "workflowSubStatusId": 7
    }
  },
  "patientNotes": [
    {
      "noteDt": null
    }
  ],
  "patient": {
    "contact": {
      "birthDate": "1981-10-19T00:00:00.000Z",
      "firstName": "Lester",
      "lastName": "Cypress",
      "primaryAddress": {
        "addressType": "Primary",
        "city": "Galloway",
        "state": {
          "stateId": 31,
          "stateCode": "NJ"
        },
        "streetAddress1": "16 West McKinley Avenue",
        "zipCode": "08205"
      },
      "primPhoneNum": "6095534826",
      "primPhoneType": "home",
      "secPhoneType": "mobile"
    },
    "clientId": 100086,
    "patientStatus": "NEW"
  },
  "patientInsurance": [
    {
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
  ],
  "estimate": {
    "loc": [
      {
        "locName": "Detox",
        "locCode": "H0014"
      }
    ]
  }
}

export const createEstimateResponse = {
  "ormVersion": 0,
  "pfrEstimateId": 5547,
  "vobId": 6556,
  "advisorPatientId": 9347,
  "fpClientId": 100086,
  "fpClientFacilityId": 109923,
  "estimateBody": {
    "isActive": true,
    "description": "No LOC - 04/09/2024",
    "selectedPFRName": "Total Estimated PFR",
    "priorCareAdjustmentPfr": 0,
    "crossoverAdjustmentPfr": 0,
    "financialAssistanceAdjustmentPfr": 0,
    "client": {
      "clientId": 100086,
      "clientName": "RCA - UAT"
    },
    "facility": {
      "facilityName": ""
    },
    "serviceLevel": "",
    "quoteMethod": "",
    "admissionDate": "2023-12-13T00:00:00.000Z",
    "selectedLevelsOfCareFacilityType": "",
    "selectedLevelsOfCare": [],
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
    "crmPrefilledLoC": [
      {
        "locName": "Detox",
        "locCode": "H0014"
      }
    ]
  },
  "createDt": "2024-04-09T15:03:42.064Z",
  "createUserId": "finpay-qa-admin@finpay.net",
  "lastUpdateUserId": null,
  "lastUpdateDt": null
}

const updateEstimateResponse = {
  "pfrEstimateId": 5547,
  "advisorPatientId": 9347,
  "vobId": 6556,
  "estimateBody": {
    "isActive": true,
    "description": "No LOC - 04/09/2024",
    "selectedPFRName": "Total Estimated PFR",
    "priorCareAdjustmentPfr": 0,
    "crossoverAdjustmentPfr": 0,
    "financialAssistanceAdjustmentPfr": 0,
    "client": {
      "clientId": 100086,
      "clientName": "RCA - UAT"
    },
    "facility": {
      "facilityName": ""
    },
    "serviceLevel": "",
    "quoteMethod": "",
    "admissionDate": "2023-12-13T00:00:00.000Z",
    "selectedLevelsOfCareFacilityType": "",
    "selectedLevelsOfCare": [],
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
    "finPay": {
      "patientEncounterId": 171329,
      "pfrEstimateId": 5547
    },
    "crmPrefilledLoC": [
      {
        "locName": "Detox",
        "locCode": "H0014"
      }
    ],
    "pfrEstimateId": 5547
  },
  "ormVersion": 0,
  "createUserId": "finpay-qa-admin@finpay.net",
  "createDt": "2024-04-09T15:03:42.064Z",
  "lastUpdateUserId": "finpay-qa-admin@finpay.net",
  "lastUpdateDt": "2024-04-09T15:10:28.121Z",
  "fpClientId": 100086,
  "fpClientFacilityId": 109923
}

export const getSalesforcePatientRecordResponseWithMinReqFields = {
  "clientId": 100086,
  "clientsPatientAccountId": "001Db000017CT68IAD",
  "clientsPatientIOCId": "500Db00000HptfcIAC",
  "patient": {
    "contact": {
      "birthDate": "1981-10-19T00:00:00.000Z",
      "firstName": "Lester",
      "lastName": "Cypress",
    },
    "clientId": 100086,
    "patientStatus": "NEW"
  },
}

export const getSalesforcePatientRecordResponseWithVOBAndInsurance = {
  "clientId": 100086,
  "clientsPatientAccountId": "001Db000017CT68IAD",
  "clientsPatientIOCId": "500Db00000HptfcIAC",
  "facilityId": 109908,
  "smsConsent": true,
  "timingRisk": {
    "timingRiskId": 1
  },
  "typeOfCare": {
    "typeOfCareId": 1
  },
  "workflow": {
    "workflowId": 2,
    "workflowStatus": {
      "workflowStatusId": 20
    },
    "workflowSubStatus": {
      "workflowSubStatusId": 7
    }
  },
  "patientNotes": [
    {
      "noteDt": null
    }
  ],
  "patient": {
    "contact": {
      "birthDate": "1981-10-19T00:00:00.000Z",
      "firstName": "Lester",
      "lastName": "Cypress",
      "primaryAddress": {
        "addressType": "Primary",
        "city": "Galloway",
        "state": {
          "stateId": 31,
          "stateCode": "NJ"
        },
        "streetAddress1": "16 West McKinley Avenue",
        "zipCode": "08205"
      },
      "primPhoneNum": "6095534826",
      "primPhoneType": "home",
      "secPhoneType": "mobile"
    },
    "clientId": 100086,
    "patientStatus": "NEW"
  },
  "vob": {
    "ooNetwDeductible": 2,
    "ooNetwDeductibleRemaining": 2,
    "ooNetwFamilyDeductibleRemaining": 2,

    "ooNetwOopIncluded": true,

    "ooNetwOopMax": 2,
    "ooNetwOopMaxRemaining": 2,
    "ooNetwFamilyOopMax": 2,
    "ooNetwFamilyOopMaxRemaining": 2,

    "policyNum": "1234",
    "activePolicy": true,
    "policyBeginDate": "2024-01-01",
    "policyEndDate": "2024-12-31",

    "ooNetwFamilyDeductible": 2,
    "digitalVerificationMethod": "manual",
    "payer": {
      "payerName": "Aetna",
      "inNetwork": false
    },
    "plan": {},

    "inNetwVobClassifications": [
      {
        "classificationName": "Substance Abuse Facility - Inpatient",
        "copayType": "no",
        "coPay": 5,
        "coInsurance": 5,
        "maxDays": 15
      }
    ],
    "ooNetwVobClassifications": [
      {
        "classificationName": "Substance Abuse Facility - Inpatient",
        "copayType": "no",
        "coPay": 5,
        "coInsurance": 5,
        "maxDays": 15
      }
    ],
    "comments": [
      {
        "comment": "VOB Approved?: undefined\n Payor: undefined Payor Code: undefined\n Co-pays: undefined Co-insurance: undefined\n Copay Info: undefined\n Coverage Network: undefined"
      }
    ]
  },
  "patientInsurance": [
    {
      "groupNumber": "8911",
      "insuranceCompanyName": "Golden Shield",
      "insurancePlanName": "Platinum Plan",
      "isInNetwork": true,
      "policyNumber": "8911",
      "OONRemainingOOPMaxAmt": 3,
      "OONRemDeductibleAmt": 3,
      "OONDeductibleAmt": 3,
      "OONDeductibleIncInOOPMaxFl": true,
      "OONFamilyDeductibleAmt": 3,
      "OONFamilyOOPMaxAmt": 3,
      "OONFamilyRemainingOOPMaxAmt": 3,
      "OONFamilyRemDeductibleAmt": 3,
      "OONOOPMaxAmt": 3,
      "INNRemainingOOPMaxAmt": 3,
      "INNRemDeductibleAmt": 3,
      "INNDeductibleAmt": 3,
      "INNDeductibleIncInOOPMaxFl": true,
      "INNFamilyDeductibleAmt": 3,
      "INNFamilyOOPMaxAmt": 3,
      "INNFamilyRemainingOOPMaxAmt": 3,
      "INNFamilyRemDeductibleAmt": 3,
      "INNOOPMaxAmt": 3
    }
  ],
  "estimate": {
    "loc": [
      {
        "locName": "Detox",
        "locCode": "H0014"
      }
    ]
  }
}

export const createVOBResponse = {
"ormVersion": 0,
  "createDt": "2024-04-09T13:56:38.229Z",
  "vobId": 6556,
  "advisorPatientId": 9347,
  "fpClientId": 100086,
  "fpClientFacilityId": 109923,
  "vobBody": {

    "inNetwDeductible": 2,
    "inNetwDeductibleRemaining": 2,
    "inNetwFamilyDeductible": 2,
    "inNetwFamilyDeductibleRemaining": 2,
    "inNetwOopIncluded": true,
    "inNetwFamilyOopMax": 2,
    "inNetwFamilyOopMaxRemaining": 2,
    "inNetwOopMax": 2,
    "inNetwOopMaxRemaining": 2,
    "ooNetwDeductible": 2,
    "ooNetwDeductibleRemaining": 2,
    "ooNetwFamilyDeductible": 2,
    "ooNetwFamilyDeductibleRemaining": 2,
    "ooNetwOopIncluded": true,
    "ooNetwOopMax": 2,
    "ooNetwOopMaxRemaining": 2,
    "ooNetwFamilyOopMax": 2,
    "ooNetwFamilyOopMaxRemaining": 2,
    "policyNum": "1234",
    "groupNum": "1234",
    "activePolicy": true,
    "policyBeginDate": "2024-01-01",
    "policyEndDate": "2024-12-31",

    "isValid": false,
    "selfPay": false,
    "digitalVerificationMethod": false,
    "client": {
      "clientName": "",
      "clientList": [],
      "clientId": 100086
    },
    "facility": {
      "facilityName": "",
      "facilityList": [],
      "facilityId": 109923
    },
    "payer": {
      "cfgPayorId": 309,
      "clientFacilityId": 109908,
      "facilityPayorCode": "00001",
      "facilityPayorId": 1661,
      "facilityPayorName": "Aetna",
      "facilityPayorPlans": [
        {
          "cfgPayorPlanId": 306,
          "clientFacilityId": 109908,
          "facilityPayorId": 1661,
          "facilityPayorLocRateLos": {
            "effectiveDate": "2024-01-01",
            "entryType": null,
            "facilityLevelOfCareId": 5439,
            "facilityPayorLocRateLosId": 7230,
            "facilityPayorPlanId": 2276,
            "isCovered": false,
            "losDays": 21,
            "pdrRate": 750
          },
          "facilityPayorPlanCode": 309,
          "facilityPayorPlanId": 2276,
          "facilityPayorPlanName": "ALL"
        }
      ],
      "inNetwork": true,
      "payersList": [
        {
          "cfgPayorPlanId": 306,
          "clientFacilityId": 109908,
          "facilityPayorId": 1661,
          "facilityPayorLocRateLos": {
            "effectiveDate": "2024-01-01",
            "entryType": null,
            "facilityLevelOfCareId": 5439,
            "facilityPayorLocRateLosId": 7230,
            "facilityPayorPlanId": 2276,
            "isCovered": false,
            "losDays": 21,
            "pdrRate": 750
          },
          "facilityPayorPlanCode": 309,
          "facilityPayorPlanId": 2276,
          "facilityPayorPlanName": "ALL"
        }
      ],
      "payorCode": "00001",
      "payorId": 309,
      "payorName": "Aetna"
    },
    "plan": {
      "cfgPayorPlanId": 306,
      "clientFacilityId": 109908,
      "facilityPayorId": 1661,
      "facilityPayorLocRateLos": {
        "effectiveDate": "2024-01-01",
        "entryType": null,
        "facilityLevelOfCareId": 5439,
        "facilityPayorLocRateLosId": 7230,
        "facilityPayorPlanId": 2276,
        "isCovered": false,
        "losDays": 21,
        "pdrRate": 750
      },
      "facilityPayorPlanCode": 309,
      "facilityPayorPlanId": 2276,
      "facilityPayorPlanName": "ALL",
      "facilityPlanId": 2276,
      "losDays": 21,
      "payersPlanList": {
        "payload": [
          {
            "cfgPayorId": 309,
            "clientFacilityId": 109908,
            "facilityPayorCode": "00001",
            "facilityPayorId": 1661,
            "facilityPayorName": "Aetna",
            "facilityPayorPlans": [
              {
                "cfgPayorPlanId": 306,
                "clientFacilityId": 109908,
                "facilityPayorId": 1661,
                "facilityPayorLocRateLos": {
                  "effectiveDate": "2024-01-01",
                  "entryType": null,
                  "facilityLevelOfCareId": 5439,
                  "facilityPayorLocRateLosId": 7230,
                  "facilityPayorPlanId": 2276,
                  "isCovered": false,
                  "losDays": 21,
                  "pdrRate": 750
                },
                "facilityPayorPlanCode": 309,
                "facilityPayorPlanId": 2276,
                "facilityPayorPlanName": "ALL"
              }
            ],
            "inNetwork": true
          },
          {
            "cfgPayorId": 13,
            "clientFacilityId": 109908,
            "facilityPayorCode": "500",
            "facilityPayorId": 1837,
            "facilityPayorName": "Average In-Network",
            "facilityPayorPlans": [
              {
                "cfgPayorPlanId": 32,
                "clientFacilityId": 109908,
                "facilityPayorId": 1837,
                "facilityPayorLocRateLos": {
                  "effectiveDate": "2024-01-01",
                  "entryType": null,
                  "facilityLevelOfCareId": 5439,
                  "facilityPayorLocRateLosId": 7238,
                  "facilityPayorPlanId": 2452,
                  "isCovered": false,
                  "losDays": 21,
                  "pdrRate": 750
                },
                "facilityPayorPlanCode": 1,
                "facilityPayorPlanId": 2452,
                "facilityPayorPlanName": "ALL"
              }
            ],
            "inNetwork": true
          },
          {
            "cfgPayorId": 4,
            "clientFacilityId": 109908,
            "facilityPayorCode": "505",
            "facilityPayorId": 1683,
            "facilityPayorName": "Davis & Sons Health",
            "facilityPayorPlans": [
              {
                "cfgPayorPlanId": 9,
                "clientFacilityId": 109908,
                "facilityPayorId": 1683,
                "facilityPayorLocRateLos": {
                  "effectiveDate": "2024-01-01",
                  "entryType": null,
                  "facilityLevelOfCareId": 5439,
                  "facilityPayorLocRateLosId": 7234,
                  "facilityPayorPlanId": 2298,
                  "isCovered": false,
                  "losDays": 21,
                  "pdrRate": 750
                },
                "facilityPayorPlanCode": 10,
                "facilityPayorPlanId": 2298,
                "facilityPayorPlanName": "ALL"
              }
            ],
            "inNetwork": true
          },
          {
            "cfgPayorId": 97,
            "clientFacilityId": 109908,
            "facilityPayorCode": "503",
            "facilityPayorId": 1872,
            "facilityPayorName": "Self-Pay",
            "facilityPayorPlans": [
              {
                "cfgPayorPlanId": 190,
                "clientFacilityId": 109908,
                "facilityPayorId": 1872,
                "facilityPayorLocRateLos": {
                  "effectiveDate": "2024-01-01",
                  "entryType": null,
                  "facilityLevelOfCareId": 5439,
                  "facilityPayorLocRateLosId": 7246,
                  "facilityPayorPlanId": 2531,
                  "isCovered": false,
                  "losDays": 21,
                  "pdrRate": 750
                },
                "facilityPayorPlanCode": 4,
                "facilityPayorPlanId": 2531,
                "facilityPayorPlanName": "ALL"
              }
            ],
            "inNetwork": false
          },
          {
            "cfgPayorId": 14,
            "clientFacilityId": 109908,
            "facilityPayorCode": "501",
            "facilityPayorId": 1869,
            "facilityPayorName": "Average Out-of-Network",
            "facilityPayorPlans": [
              {
                "cfgPayorPlanId": 33,
                "clientFacilityId": 109908,
                "facilityPayorId": 1869,
                "facilityPayorLocRateLos": {
                  "effectiveDate": "2024-01-01",
                  "entryType": null,
                  "facilityLevelOfCareId": 5439,
                  "facilityPayorLocRateLosId": 7242,
                  "facilityPayorPlanId": 2528,
                  "isCovered": false,
                  "losDays": 21,
                  "pdrRate": 750
                },
                "facilityPayorPlanCode": 2,
                "facilityPayorPlanId": 2528,
                "facilityPayorPlanName": "ALL"
              }
            ],
            "inNetwork": false
          },
          {
            "cfgPayorId": 1,
            "clientFacilityId": 109908,
            "facilityPayorCode": "550",
            "facilityPayorId": 1639,
            "facilityPayorName": "6 Degrees Health",
            "facilityPayorPlans": [
              {
                "cfgPayorPlanId": 1,
                "clientFacilityId": 109908,
                "facilityPayorId": 1639,
                "facilityPayorLocRateLos": {
                  "effectiveDate": "",
                  "entryType": "",
                  "isCovered": false,
                  "losDays": 0,
                  "pdrRate": 0
                },
                "facilityPayorPlanCode": 165,
                "facilityPayorPlanId": 2254,
                "facilityPayorPlanName": "ALL"
              }
            ],
            "inNetwork": true
          }
        ],
        "type": "vobContext/getEstimatorFacilityPayers/fulfilled"
      },
      "payorPlanId": 306,
      "pdrRate": 750,
      "planCode": 309,
      "planName": "ALL"
    },
    "liveVOB": false,
    "inNetwVobClassifications": [],
    "ooNetwVobClassifications": [],
    "patientNotes": [
      {
        "noteDt": null
      }
    ]
  },
  "createUserId": "finpay-qa-admin@finpay.net",
  "lastUpdateUserId": null,
  "lastUpdateDt": null
}
