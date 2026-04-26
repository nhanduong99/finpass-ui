/* istanbul ignore file */

import {
  ImplementationFacility,
} from '../../implementation-specialist/components/implementation-clients/details/models/implementation-facility';
import { PhoneType } from "../../shared/model/primary-contact";

export const facilitiesState: ImplementationFacility[][] = [
	[
		 {
				"clientId": 100093,
				"facilityId": 100121,
				"customDocTokenId": "3959d3a176ef1049b5787cfcdc94a09e6cbb958e",
				"facilityName": "SMG ",
				"facilityType": "",
				"isRuleSetupComplete": true,
				"outpatientEnabled": false,
				"patientPmtFreq": "F,M,W,E",
				"payOutDay": 0,
				"payOutFreq": "daily",
				"phoneNum": "855-434-6749",
				"taxId": "123456789",
				"taxIdLast4": "6789",
				"vboPfrThreshold": 5,
				"vboTimeThreshold": 5,
				"websiteUrl": "www.finpay.net",
				"monthlyOperatingCostIp": 33000,
				"monthlyOperatingCostOp": 24000,
				"bedCapacityIp": 110,
				"bedCapacityOp": 230,
				"address":{
					 "addressId": 100434,
					 "streetAddress1": "1234 Baker Street",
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
				"externalAccount":{
					 "externalAccountId": "acct_1M5X65GfwN4ak1Y4",
					 "externalStatus": "new",
				},
				"paynowExternalAccount":{
					 "externalAccountId": "acct_1M5X6KGgAKq5frzH",
					 "externalStatus": "new",
				},
				"primaryContact":{
					 "contactIncome": {
							"contactIncomeId": 1,
							"yearlySalary": 100000,
							"employer": "",
							"yearsAtEmployer": 5,
							"verificationScore": 12,
							"retirementIncome": 10000,
							"capacityToPay": 12,
							"disposableIncome": 10000,
							"businessIncome": 10000,
							"wealthIncome": 10000,
							"wagesAndEarnings": 10000,
							"isEmployed": false,
					 },
					 "contactId": 100412,
					 "title": "",
					 "firstName": "Kiernan",
					 "middleName": "",
					 "lastName": "Murray",
					 "email": "finpay@finpay.net",
					 "primPhoneNum": "222-555-1212",
					 "primPhoneType": PhoneType.mobile,
					 "primPhoneExtn": "",
					 "secPhoneNum": "874-575-5555",
					 "secPhoneType": PhoneType.mobile,
					 "birthDate": "null",
					 "externalId": "person_4JX4el008EoNv3V",
					 "externalVerifyStatus": "verified",
					 "leaveVMFl": false,
					 "smsConsentFl": false,
					 "primaryAddress":{
							"addressId": 100435,
							"streetAddress1": "1234 Baker St",
							"streetAddress2": "",
							"city": "Philadelphia",
							"zipCode": "19320",
							"zipCode4":"",
							"addressType":"",
							"state":{
								 "stateId": 39,
								 "stateCode": "PA",
								 "stateName": "Pennsylvania"
							}
					 },
					 "ssn": "",
					 "ssnLast4": ""
				},
				"workflow":{
					 "workflowId": 1,
					 "workflowName": "Client On-boarding",
					 "workflowStatus":{
							"workflowStatusId": 2,
							"workflowStatusDesc": "Active"
					 },
					 "workflowSubStatus":{
							"workflowSubStatusId": 4,
							"workflowSubStatusDesc": "Account Active"
					 },
					 "workflowStatusDt":""
				},
				"customConfigs":[
					 {
							"configKey": "ACCT_HELP_TEXT",
							"configValue": "Locate the account number on the upper left corner of your bill. It should be in the form",
							"displayOrder": 15
					 },
					 {
							"configKey":"ACCT_ID",
							"configValue":"Account Number",
							"displayOrder":10
					 },
					 {
							"configKey": "BANNER_TEXT",
							"configValue": "Welcome to FinPay, the patient financial management partner of Square Medical Group",
							"displayOrder": 5
					 }
				],
				"rulesGrouped": [],
				"rulesUngrouped": [],
				"referenceNumberName": ".Account Number",
				"referenceNumberHelpText": "Locate the account number on the upper left corner of your bill. It should be in the form", 
				"bannerText": "Welcome to FinPay, the patient financial management partner of Square Medical Group",
		 }
	]
]