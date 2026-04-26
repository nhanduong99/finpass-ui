/* istanbul ignore file */

import { Vob } from "../../admissions-advisor/models/vob";

export const vobState: Vob = {
	"isValid": true,
	"selfPay": false,
	"digitalVerificationMethod": false,
	"client":{
		 "clientId": 100093,
		 "clientName": "Square Medical Group"
	},
	"facility":{
		"facilityId": 100121,
		"facilityName": "SMG",
		"facilityList": [],
	},
	"payer":{
		"payorId": 1,
		"payorName": "6 Degrees Health",
		"payorCode": "55.",
		"inNetwork": true,
	},
	"plan": {
		"planCode": "165",
		"facilityPlanId": 1,
		"pdrRate": 385,
		"losDays": 7,
		"payorPlanId": 1,
		"planName": "6 Degrees Health"
	},
	"groupNum": "",
	"policyNum": "",
	"liveVOB": false,
	"activePolicy": true,
	"policyBeginDate": "2023-01-01T05:00:00.000Z",
	"policyEndDate": "2024-12-01T05:00:00.000Z",
	"inNetwDeductible": 1000,
	"inNetwDeductibleRemaining": 1000,
	"inNetwFamilyDeductible": undefined,
	"inNetwFamilyDeductibleRemaining": undefined,
	"inNetwOopIncluded": true,
	"inNetwOopMax": 5000,
	"inNetwOopMaxRemaining": 5000,
	"inNetwFamilyOopMax": undefined,
	"inNetwFamilyOopMaxRemaining": undefined,
	"inNetwVobClassifications":[{
				"selectedClassification": {
					"vobClassificationId": 1,
					"vobClassificationName": "Substance Abuse Facility - Inpatient",
					"vobClassificationDesc": "Substance Abuse Facility - Inpatient",
				},
				"coInsurance": 10,
				"coPay": null,
				"maxDays": null,
				"coPaySelection": "n",
		 },
	],
	"ooNetwDeductible": undefined,
	"ooNetwDeductibleRemaining": undefined,
	"ooNetwFamilyDeductible": undefined,
	"ooNetwFamilyDeductibleRemaining": undefined,
	"ooNetwOopIncluded": false,
	"ooNetwOopMax": undefined,
	"ooNetwOopMaxRemaining": undefined,
	"ooNetwFamilyOopMax": undefined,
	"ooNetwFamilyOopMaxRemaining": undefined,
	"ooNetwVobClassifications": [],
	"vobId": undefined
}