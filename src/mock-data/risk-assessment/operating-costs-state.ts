import { saveCallbackStatus } from "@finpay-development/shared-components";

export const initialState = {
    implementationContext: {
        implementationSpecialistClient: {
            currentClientEntityDetails: {
                clientId :100093,
                companyName:"Square Medical Group",
                website:"www.finpay.net",
                streetAddress1:"1234 Baker Street",
                streetAddress2:"",
                city:"Philadelphia",
                state:39,
                zipCode:"19320",
                firstName:"Michele",
                lastName:"Morris",
                email:"michele.morris+QATEST@finpay.net",
                phone:"222-555-1212",
                ext:"",
                mobilePhone:"503-853-6317"
            },
            isLoadingClientRiskAssessmentConfigs: false,
            clientRiskAssessmentConfigs: [],
            clientRiskAssessmentConfigLoadingStatus: saveCallbackStatus.none,
            deleteClientRiskAssessmentConfigStatus: saveCallbackStatus.none,
        },
        implementationFacility: {
            isLoading: false,
            facilities: [
                {
                    "clientId": 100093,
                    "facilityId": 100121,
                    "customDocTokenId": "3959d3a176ef1049b5787cfcdc94a09e6cbb958e",
                    "facilityName": "SMG ",
                    "facilityType": "",
                    "isRuleSetupComplete": true,
                    "outpatientEnabled": false,
                    "patientPmtFreq": "F,M,W,E",
                    "payOutDay": null,
                    "payOutFreq": "daily",
                    "phoneNum": "855-434-6749",
                    "taxId": "123456789",
                    "taxIdLast4": "6789",
                    "rcInNetworkPfrHigh": 1500,
                    "rcInNetworkPfrLow": 500,
                    "rcOutOfNetworkPfrHigh": 3000,
                    "rcOutOfNetworkPfrLow": 500,
                    "vboPfrThreshold": 5,
                    "vboTimeThreshold": 5,
                    "extBillingCustomerId": null,
                    "websiteUrl": "www.finpay.net",
                    "monthlyOperatingCostIp": 1000234,
                    "monthlyOperatingCostOp": 1000234,
                    "bedCapacityIp": 125,
                    "bedCapacityOp": 125,
                    "extClientFacilityId": "sm1",
                    "address": {
                        "addressId": 100434,
                        "streetAddress1": "1234 Baker St",
                        "streetAddress2": "",
                        "city": "Philadelphia",
                        "zipCode": "19320",
                        "zipCode4": "",
                        "addressType": "",
                        "state": {
                            "stateId": 39,
                            "stateCode": "PA",
                            "stateName": "Pennsylvania"
                        }
                    },
                    "externalAccount": {
                        "externalAccountNotPresent": false,
                        "externalAccountId": "acct_1M5X65GfwN4ak1Y4",
                        "externalStatus": "new",
                        "externalEventTimestamp": 1686672497
                    },
                    "paynowExternalAccount": {
                        "externalAccountNotPresent": false,
                        "externalAccountId": "acct_1M5X6KGgAKq5frzH",
                        "externalStatus": "new",
                        "externalEventTimestamp": 1668787657
                    },
                    "primaryContact": {
                        "fullName": "Kiernan  Murray",
                        "externalIdNotPresent": false,
                        "contactId": 100412,
                        "title": "",
                        "firstName": "Kiernan ",
                        "middleName": "",
                        "lastName": "Murray",
                        "email": "finpay@finpay.net",
                        "primPhoneNum": "222-555-1212",
                        "primPhoneType": "mobile",
                        "primPhoneExtn": "",
                        "secPhoneNum": "503-853-6666",
                        "secPhoneType": "home",
                        "randomUuid": null,
                        "birthDate": null,
                        "externalId": "person_4JX4el008EoNv3Vq",
                        "externalVerifyStatus": "verified",
                        "leaveVMFl": null,
                        "smsConsentFl": null,
                        "primaryAddress": {
                            "addressId": 100435,
                            "streetAddress1": "1234 Baker St",
                            "streetAddress2": "",
                            "city": "Philadelphia",
                            "stateId": 39,
                            "zipCode": "19320",
                            "zipCode4": "",
                            "addressType": "",
                            "convRunNum": null,
                            "state": {
                                "stateId": 39,
                                "stateCode": "PA",
                                "stateName": "Pennsylvania"
                            }
                        },
                        "bankAccountName": null,
                        "bankAccountNumber": null,
                        "bankAccountRoutingNumber": null,
                        "contactIncome": null,
                        "ssn": null,
                        "ssnLast4": null
                    },
                    "workflow": {
                        "workflowId": 1,
                        "workflowName": "Client On-boarding",
                        "workflowStatus": {
                            "workflowStatusId": 2,
                            "workflowStatusDesc": "Active"
                        },
                        "workflowSubStatus": {
                            "workflowSubStatusId": 4,
                            "workflowSubStatusDesc": "Account Active"
                        },
                        "workflowStatusDt": null
                    },
                    "customConfigs": [
                        {
                            "configKey": "ACCT_HELP_TEXT",
                            "configValue": "Locate the account number on the upper left corner of your bill. It should be in the form ",
                            "displayOrder": 15
                        },
                        {
                            "configKey": "ACCT_ID",
                            "configValue": ".Account Number",
                            "displayOrder": 10
                        },
                        {
                            "configKey": "BANNER_TEXT",
                            "configValue": "Welcome to FinPay, the patient financial management partner of Square Medical Group",
                            "displayOrder": 5
                        }
                    ],
                    "workflowStatusDt": null
                },
                {
                    "clientId": 100093,
                    "facilityId": 104055,
                    "customDocTokenId": "fe7165341e632592ce5446273424655befb28263",
                    "facilityName": "SMG Facility 2 InActive",
                    "facilityType": "Hospital",
                    "isRuleSetupComplete": true,
                    "outpatientEnabled": true,
                    "patientPmtFreq": "F,M,W,E",
                    "payOutDay": "19",
                    "payOutFreq": "monthly",
                    "phoneNum": "410-517-5432",
                    "taxId": "123456789",
                    "taxIdLast4": "6789",
                    "rcInNetworkPfrHigh": 200,
                    "rcInNetworkPfrLow": 200,
                    "rcOutOfNetworkPfrHigh": 300,
                    "rcOutOfNetworkPfrLow": 300,
                    "vboPfrThreshold": 5,
                    "vboTimeThreshold": 14,
                    "extBillingCustomerId": null,
                    "websiteUrl": "www.windermere.dev",
                    "monthlyOperatingCostIp": 325000,
                    "monthlyOperatingCostOp": 135000,
                    "bedCapacityIp": 615,
                    "bedCapacityOp": 115,
                    "extClientFacilityId": "sm2",
                    "address": {
                        "addressId": 114652,
                        "streetAddress1": "4010 Cambridge Place",
                        "streetAddress2": "Ste 205",
                        "city": "Reisterstown",
                        "zipCode": "21136",
                        "zipCode4": "5555",
                        "addressType": "Residential",
                        "state": {
                            "stateId": 21,
                            "stateCode": "MD",
                            "stateName": "Maryland"
                        }
                    },
                    "externalAccount": {
                        "externalAccountNotPresent": false,
                        "externalAccountId": "acct_1M5X65GfwN4ak1Y4",
                        "externalStatus": "new",
                        "externalEventTimestamp": 1686672497
                    },
                    "paynowExternalAccount": {
                        "externalAccountNotPresent": false,
                        "externalAccountId": "acct_1M2duaGbWWMrkqii",
                        "externalStatus": "new",
                        "externalEventTimestamp": 1668098853
                    },
                    "primaryContact": {
                        "fullName": "Michael Case",
                        "externalIdNotPresent": false,
                        "contactId": 111385,
                        "title": "Mr",
                        "firstName": "Michael",
                        "middleName": "W",
                        "lastName": "Case",
                        "email": "mark.horninger+michael.m.case@finpay.net",
                        "primPhoneNum": "410-517-5432",
                        "primPhoneType": "Home",
                        "primPhoneExtn": "3123",
                        "secPhoneNum": "410-517-5432",
                        "secPhoneType": "Mobil",
                        "randomUuid": "g566sr45g6dr5g4h6dr",
                        "birthDate": "1999-05-25",
                        "externalId": "person_4JuMWO00V5Xwnai5",
                        "externalVerifyStatus": "verified",
                        "leaveVMFl": false,
                        "smsConsentFl": true,
                        "primaryAddress": {
                            "addressId": 114653,
                            "streetAddress1": "123 Test Srt",
                            "streetAddress2": "Apt 123",
                            "city": "LA",
                            "stateId": 10,
                            "zipCode": "12345",
                            "zipCode4": "1234",
                            "addressType": "Residential",
                            "convRunNum": null,
                            "state": {
                                "stateId": 10,
                                "stateCode": "FL",
                                "stateName": "Florida"
                            }
                        },
                        "bankAccountName": null,
                        "bankAccountNumber": null,
                        "bankAccountRoutingNumber": null,
                        "contactIncome": null,
                        "ssn": null,
                        "ssnLast4": null
                    },
                    "workflow": {
                        "workflowId": 1,
                        "workflowName": "Client On-boarding",
                        "workflowStatus": {
                            "workflowStatusId": 2,
                            "workflowStatusDesc": "Active"
                        },
                        "workflowSubStatus": {
                            "workflowSubStatusId": 4,
                            "workflowSubStatusDesc": "Account Active"
                        },
                        "workflowStatusDt": null
                    },
                    "customConfigs": [
                        {
                            "configKey": "ACCT_HELP_TEXT",
                            "configValue": "description of Account Number for Windermere Schaumburg",
                            "displayOrder": 15
                        },
                        {
                            "configKey": "ACCT_ID",
                            "configValue": "Account Number",
                            "displayOrder": 10
                        },
                        {
                            "configKey": "BANNER_TEXT",
                            "configValue": "Welcome to Windermere Schaumburg facility",
                            "displayOrder": 5
                        }
                    ],
                    "workflowStatusDt": null
                },
                {
                    "clientId": 100093,
                    "facilityId": 104056,
                    "customDocTokenId": "fe7165341e632592ce5446273424655befb28263",
                    "facilityName": "SMG Facility 3",
                    "facilityType": "Hospital",
                    "isRuleSetupComplete": true,
                    "outpatientEnabled": true,
                    "patientPmtFreq": "F,M,W,E",
                    "payOutDay": null,
                    "payOutFreq": "daily",
                    "phoneNum": "410-517-5432",
                    "taxId": "123456789",
                    "taxIdLast4": "6789",
                    "rcInNetworkPfrHigh": 200,
                    "rcInNetworkPfrLow": 200,
                    "rcOutOfNetworkPfrHigh": 300,
                    "rcOutOfNetworkPfrLow": 300,
                    "vboPfrThreshold": 5,
                    "vboTimeThreshold": 14,
                    "extBillingCustomerId": null,
                    "websiteUrl": "www.windermere.dev",
                    "monthlyOperatingCostIp": null,
                    "monthlyOperatingCostOp": null,
                    "bedCapacityIp": null,
                    "bedCapacityOp": null,
                    "extClientFacilityId": "f5541575-944c-4b30-9f3c-55d66f2a3393",
                    "address": {
                        "addressId": 114654,
                        "streetAddress1": "4010 Cambridge Place",
                        "streetAddress2": "Ste 205",
                        "city": "Reisterstown",
                        "zipCode": "21136",
                        "zipCode4": "5555",
                        "addressType": "Residential",
                        "state": {
                            "stateId": 21,
                            "stateCode": "MD",
                            "stateName": "Maryland"
                        }
                    },
                    "externalAccount": {
                        "externalAccountNotPresent": false,
                        "externalAccountId": "acct_1MRgL12fJr4BzJbH",
                        "externalStatus": "new",
                        "externalEventTimestamp": 1674066380
                    },
                    "paynowExternalAccount": {
                        "externalAccountNotPresent": false,
                        "externalAccountId": "acct_1MRgLtGgkCrKxPvH",
                        "externalStatus": "new",
                        "externalEventTimestamp": 1674066434
                    },
                    "primaryContact": {
                        "fullName": "Michael Case",
                        "externalIdNotPresent": false,
                        "contactId": 111386,
                        "title": "Mr",
                        "firstName": "Michael",
                        "middleName": "W",
                        "lastName": "Case",
                        "email": "mark.horninger+michael.m.case@finpay.net",
                        "primPhoneNum": "410-517-5432",
                        "primPhoneType": "Home",
                        "primPhoneExtn": "3123",
                        "secPhoneNum": "410-517-5432",
                        "secPhoneType": "Mobil",
                        "randomUuid": "g566sr45g6dr5g4h6dr",
                        "birthDate": "1999-05-25",
                        "externalId": "person_4JuMWO00V5Xwnai5",
                        "externalVerifyStatus": "verified",
                        "leaveVMFl": false,
                        "smsConsentFl": true,
                        "primaryAddress": {
                            "addressId": 114655,
                            "streetAddress1": "123 Test Srt",
                            "streetAddress2": "Apt 123",
                            "city": "LA",
                            "stateId": 10,
                            "zipCode": "12345",
                            "zipCode4": "1234",
                            "addressType": "Residential",
                            "convRunNum": null,
                            "state": {
                                "stateId": 10,
                                "stateCode": "FL",
                                "stateName": "Florida"
                            }
                        },
                        "bankAccountName": null,
                        "bankAccountNumber": null,
                        "bankAccountRoutingNumber": null,
                        "contactIncome": null,
                        "ssn": null,
                        "ssnLast4": null
                    },
                    "workflow": {
                        "workflowId": 1,
                        "workflowName": "Client On-boarding",
                        "workflowStatus": {
                            "workflowStatusId": 2,
                            "workflowStatusDesc": "Active"
                        },
                        "workflowSubStatus": {
                            "workflowSubStatusId": 4,
                            "workflowSubStatusDesc": "Account Active"
                        },
                        "workflowStatusDt": null
                    },
                    "customConfigs": [
                        {
                            "configKey": "ACCT_HELP_TEXT",
                            "configValue": "description of Account Number for Windermere Schaumburg",
                            "displayOrder": 15
                        },
                        {
                            "configKey": "ACCT_ID",
                            "configValue": "Account Number",
                            "displayOrder": 10
                        },
                        {
                            "configKey": "BANNER_TEXT",
                            "configValue": "Welcome to Windermere Schaumburg facility",
                            "displayOrder": 5
                        }
                    ],
                    "workflowStatusDt": null
                },
                {
                    "clientId": 100093,
                    "facilityId": 104057,
                    "customDocTokenId": "fe7165341e632592ce5446273424655befb28263",
                    "facilityName": "SMG Facility 4",
                    "facilityType": "Hospital",
                    "isRuleSetupComplete": true,
                    "outpatientEnabled": true,
                    "patientPmtFreq": "F,M,W,E",
                    "payOutDay": null,
                    "payOutFreq": "daily",
                    "phoneNum": "410-517-5432",
                    "taxId": "123456789",
                    "taxIdLast4": "6789",
                    "rcInNetworkPfrHigh": 200,
                    "rcInNetworkPfrLow": 200,
                    "rcOutOfNetworkPfrHigh": 300,
                    "rcOutOfNetworkPfrLow": 300,
                    "vboPfrThreshold": 5,
                    "vboTimeThreshold": 14,
                    "extBillingCustomerId": null,
                    "websiteUrl": "www.windermere.dev",
                    "monthlyOperatingCostIp": 30000,
                    "monthlyOperatingCostOp": 15000,
                    "bedCapacityIp": 15,
                    "bedCapacityOp": 80,
                    "extClientFacilityId": null,
                    "address": {
                        "addressId": 114656,
                        "streetAddress1": "4010 Cambridge Place",
                        "streetAddress2": "Ste 205",
                        "city": "Reisterstown",
                        "zipCode": "21136",
                        "zipCode4": "5555",
                        "addressType": "Residential",
                        "state": {
                            "stateId": 21,
                            "stateCode": "MD",
                            "stateName": "Maryland"
                        }
                    },
                    "externalAccount": {
                        "externalAccountNotPresent": false,
                        "externalAccountId": "acct_1M5X65GfwN4ak1Y4",
                        "externalStatus": "new",
                        "externalEventTimestamp": 1686672497
                    },
                    "paynowExternalAccount": {
                        "externalAccountNotPresent": false,
                        "externalAccountId": "acct_1M5X6KGgAKq5frzH",
                        "externalStatus": "new",
                        "externalEventTimestamp": 1668787657
                    },
                    "primaryContact": {
                        "fullName": "Michael Case",
                        "externalIdNotPresent": false,
                        "contactId": 111387,
                        "title": "Mr",
                        "firstName": "Michael",
                        "middleName": "W",
                        "lastName": "Case",
                        "email": "mark.horninger+michael.m.case@finpay.net",
                        "primPhoneNum": "410-517-5432",
                        "primPhoneType": "Home",
                        "primPhoneExtn": "3123",
                        "secPhoneNum": "410-517-5432",
                        "secPhoneType": "Mobil",
                        "randomUuid": "g566sr45g6dr5g4h6dr",
                        "birthDate": "1999-05-25",
                        "externalId": "person_4JuMWO00V5Xwnai5",
                        "externalVerifyStatus": "verified",
                        "leaveVMFl": false,
                        "smsConsentFl": true,
                        "primaryAddress": {
                            "addressId": 114657,
                            "streetAddress1": "123 Test Srt",
                            "streetAddress2": "Apt 123",
                            "city": "LA",
                            "stateId": 10,
                            "zipCode": "12345",
                            "zipCode4": "1234",
                            "addressType": "Residential",
                            "convRunNum": null,
                            "state": {
                                "stateId": 10,
                                "stateCode": "FL",
                                "stateName": "Florida"
                            }
                        },
                        "bankAccountName": null,
                        "bankAccountNumber": null,
                        "bankAccountRoutingNumber": null,
                        "contactIncome": null,
                        "ssn": null,
                        "ssnLast4": null
                    },
                    "workflow": {
                        "workflowId": 1,
                        "workflowName": "Client On-boarding",
                        "workflowStatus": {
                            "workflowStatusId": 2,
                            "workflowStatusDesc": "Active"
                        },
                        "workflowSubStatus": {
                            "workflowSubStatusId": 4,
                            "workflowSubStatusDesc": "Account Active"
                        },
                        "workflowStatusDt": null
                    },
                    "customConfigs": [
                        {
                            "configKey": "ACCT_HELP_TEXT",
                            "configValue": "description of Account Number for Windermere Schaumburg",
                            "displayOrder": 15
                        },
                        {
                            "configKey": "ACCT_ID",
                            "configValue": "Account Number",
                            "displayOrder": 10
                        },
                        {
                            "configKey": "BANNER_TEXT",
                            "configValue": "Welcome to Windermere Schaumburg facility",
                            "displayOrder": 5
                        }
                    ],
                    "workflowStatusDt": null
                }
            ]

        }
    }
}


