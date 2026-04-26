/* istanbul ignore file */

import { Vob } from "../admissions-advisor/models/vob";

export const vobState: Vob = {
	"isValid":true,
	"selfPay":false,
	"digitalVerificationMethod":false,
	"client":{
		 "clientId":100068,
		 "clientName":"Apollo"
	},
	"facility":{
		 "facilityId":100104,
		 "facilityName":"ApolloTwentyTwo"
	},
	"payer":{
		 "payorId":11,
		 "payorName":"Anthem",
		 "payorCode":"509",
		 "inNetwork":true,
		 "payersList":[],
	},
	"plan":{
		 "payorPlanId":24,
		 "planName":"Anthem - All",
		 "planCode":"25",
		 "facilityPlanId":1,
		 "pdrRate":350,
		 "losDays":5
	},
	"groupNum":"group123",
	"policyNum":"policy123",
	"liveVOB":false,
	"activePolicy":true,
	"policyBeginDate":"2022-08-01",
	"policyEndDate":"2023-05-01T04:00:00.000Z",
	"inNetwDeductible":1000,
	"inNetwDeductibleRemaining":1500,
	"inNetwFamilyDeductible":1000,
	"inNetwFamilyDeductibleRemaining":1500,
	"inNetwOopIncluded":false,
	"inNetwOopMax":5000,
	"inNetwOopMaxRemaining":4000,
	"inNetwFamilyOopMax":10000,
	"inNetwFamilyOopMaxRemaining":5000,
	"inNetwVobClassifications":[
		 {
				"id":0.34222470129075755,
				"selectedClassification":{
					 "vobClassificationId":2,
					 "vobClassificationName":"Dental Care",
					 "vobClassificationDesc":"Dental Care",
					 "ormVersion":0,
					 "createUserId":"finpay",
					 "createDt":"2022-07-20T00:00:00.000Z",
					 "lastUpdateUserId":"finpay",
					 "lastUpdateDt":"2022-07-20T00:00:00.000Z"
				},
				"coInsurance":25,
				"coPay": 50,
				"maxDays":10,
				"coPaySelection":"y"
		 },
		 {
				"id":0.23082805952664653,
				"selectedClassification":{
					 "vobClassificationId":3,
					 "vobClassificationName":"Mental Health Facility - Inpatient",
					 "vobClassificationDesc":"Mental Health Facility - Inpatient",
					 "ormVersion":0,
					 "createUserId":"finpay",
					 "createDt":"2023-01-21T00:00:00.000Z",
					 "lastUpdateUserId":"finpay",
					 "lastUpdateDt":"2023-01-21T00:00:00.000Z"
				},
				"coPaySelection":"y",
				"coInsurance":25,
				"coPay":150,
				"maxDays":10
		 }
	],
	"ooNetwDeductible":1000,
	"ooNetwDeductibleRemaining":2500,
	"ooNetwFamilyDeductible":2500,
	"ooNetwFamilyDeductibleRemaining":2500,
	"ooNetwOopIncluded":true,
	"ooNetwOopMax":5300,
	"ooNetwOopMaxRemaining":8000,
	"ooNetwFamilyOopMax":8000,
	"ooNetwFamilyOopMaxRemaining":8000,
	"ooNetwVobClassifications":[
		 {
				"id":0.890054685446825,
				"selectedClassification":{
					 "vobClassificationId":13,
					 "vobClassificationName":"Substance Abuse Facility - Inpatient",
					 "vobClassificationDesc":"Substance Abuse Facility - Inpatient",
					 "ormVersion":0,
					 "createUserId":"finpay",
					 "createDt":"2022-07-20T00:00:00.000Z",
					 "lastUpdateUserId":"finpay",
					 "lastUpdateDt":"2022-07-20T00:00:00.000Z"
				},
				"coInsurance":30,
				"coPay":25,
				"maxDays":4,
				"coPaySelection":"n"
		 }
	],
	"vobId":245
}