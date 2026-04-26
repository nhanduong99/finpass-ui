/* istanbul ignore file */

import {
  ImplementationFacility,
} from '../implementation-specialist/components/implementation-clients/details/models/implementation-facility';
import { PhoneType } from "../shared/model/primary-contact";

export const facilitiesState: ImplementationFacility[][] = [
	[
		 {
				"clientId":100068,
				"facilityId":100104,
				"customDocTokenId":"1e7165341e632592ce5446273424655befb28263",
				"facilityName":"ApolloTwentyTwo",
				"facilityType":"",
				"isRuleSetupComplete":true,
				"outpatientEnabled":false,
				"patientPmtFreq":"M,W",
				"payOutDay":0,
				"payOutFreq":"daily",
				"phoneNum":"971-514-4555",
				"taxId":"211254541",
				"taxIdLast4":"4541",
				"vboPfrThreshold":2,
				"vboTimeThreshold":5,
				"websiteUrl":"www.apolloTwo.com",
				"monthlyOperatingCostIp":45000,
				"monthlyOperatingCostOp":40000,
				"bedCapacityIp":300,
				"bedCapacityOp":400,
				"address":{
					 "addressId":100392,
					 "streetAddress1":"test address update",
					 "streetAddress2":"",
					 "city":"chennai",
					 "zipCode":"11112",
					 "zipCode4":"",
					 "addressType":"",
					 "state":{
							"stateId":7,
							"stateCode":"CT",
							"stateName":"Connecticut"
					 }
				},
				"externalAccount":{
					 "externalAccountId":"acct_1KLtqM2fMaEU9HKG",
					 "externalStatus":"new",
				},
				"paynowExternalAccount":{
					 "externalAccountId":"acct_1LyyKd2fY28s4l32",
					 "externalStatus":"Disabled",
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
					 "contactId":100286,
					 "title":"",
					 "firstName":"rubin",
					 "middleName":"",
					 "lastName":"silas",
					 "email":"testCase@gmail.com",
					 "primPhoneNum":"984-425-2522",
					 "primPhoneType": PhoneType.home,
					 "primPhoneExtn":"",
					 "secPhoneNum":"874-575-5555",
					 "secPhoneType": PhoneType.mobile,
					 "birthDate":"1995-12-03",
					 "externalId":"person_4KLvR300pcgTTSBm",
					 "externalVerifyStatus":"new",
					 "leaveVMFl":false,
					 "smsConsentFl":false,
					 "primaryAddress":{
							"addressId":100393,
							"streetAddress1":"tev",
							"streetAddress2":"",
							"city":"jjiijij",
							"zipCode":"12545",
							"zipCode4":"",
							"addressType":"",
							"state":{
								 "stateId":9,
								 "stateCode":"DC",
								 "stateName":"District of Columbia"
							}
					 },
					 "ssn":"",
					 "ssnLast4":""
				},
				"workflow":{
					 "workflowId":1,
					 "workflowName":"Client On-boarding",
					 "workflowStatus":{
							"workflowStatusId":2,
							"workflowStatusDesc":"Active"
					 },
					 "workflowSubStatus":{
							"workflowSubStatusId":4,
							"workflowSubStatusDesc":"Account Active"
					 },
					 "workflowStatusDt":""
				},
				"customConfigs":[
					 {
							"configKey":"ACCT_HELP_TEXT",
							"configValue":"Locate the account number on the upper left corner of your bill. It should be in the form 91-nnnnnn",
							"displayOrder":15
					 },
					 {
							"configKey":"ACCT_ID",
							"configValue":"Account Number",
							"displayOrder":10
					 },
					 {
							"configKey":"BANNER_TEXT",
							"configValue":"Welcome to FinPay, the patient financial management partner of ApolloTwentyTwo",
							"displayOrder":5
					 }
				],
				"rulesGrouped": [],
				"rulesUngrouped": [],
				"referenceNumberName": "",
				"referenceNumberHelpText": "", 
				"bannerText": "",
		 }
	]
]