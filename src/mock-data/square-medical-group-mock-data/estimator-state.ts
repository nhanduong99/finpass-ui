/* istanbul ignore file */

import { EstimatorBody } from "../../admissions-advisor/models/estimator";

export const estimatorState: EstimatorBody = {
	"isActive": true,
	"description": "Test Estimate with all available data fields",
	"client":{
		 "clientName": "Square Medical Group",
		 "clientId": 100093
	},
	"facility":{
		 "facilityId": 100121,
		 "facilityName": "Square Medical Group"
	},
	"serviceLevel": "inpatient",
	"quoteMethod": "avglos",
	"admissionDate": "Mon Jan 08 2024",
	"selectedLevelsOfCare":[
		 {
				"facilityLevelOfCareId": 3,
				"clientFacilityId": 100121,
				"cfgLevelOfCareId": 3,
				"facilityLevelOfCareCode": "123-42",
				"facilityLevelOfCareName": "Residential 2",
				"sortOrder": 2,
				"perDiemOperatingCost": 700,
				"minRevenueAmount": 1000,
				"minRevenueFlatRate": true,
				"facilityLocRlos":{
					 "losDays": 30,
					 "clientFacilityId": 100121,
					 "facilityLevelOfCareId": 3,
					 "facilityLocRlosId": 1,

				},
				"facilityPayorLocRateLos":{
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
				"manualRatesLos": {
					"pdrRate": 0,
					"losDays": 0
				},
				"scaRatesLos":{
					 "pdrRate": 0,
					 "losDays": 0
				},
				"selectedRateLos":{
					 "pdrRate": 385,
					 "losDays": 7
				}
		 },
		 {
				"facilityLevelOfCareId": 4,
				"clientFacilityId": 100121,
				"cfgLevelOfCareId": 4,
				"facilityLevelOfCareCode": "1002 MH / H0018 MH",
				"facilityLevelOfCareName": "Rehab",
				"sortOrder": 10,
				"perDiemOperatingCost": 600,
				"minRevenueAmount": 700,
				"minRevenueFlatRate": false,
				"facilityLocRlos":{
					 "losDays": 3,
					 "clientFacilityId": 100121,
					 "facilityLevelOfCareId": 4,
					 "facilityLocRlosId": 2
				},
				"facilityPayorLocRateLos":{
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
				"vobClassificationId": 1,
				"thirdPartyAverageInnLos": 21,
				"thirdPartyAverageInnPdr": 800,
				"thirdPartyAverageOnnLos": 21,
				"thirdPartyAverageOnnPdr": 800,
				"manualRatesLos": {
					"pdrRate": 0,
					"losDays": 0
				},
				"scaRatesLos":{
					 "pdrRate": 0,
					 "losDays": 0
				},
				"selectedRateLos":{
					 "pdrRate": 300,
					 "losDays": 30
				}
		 },
		 {
				"facilityLevelOfCareId": 5352,
				"clientFacilityId": 100121,
				"cfgLevelOfCareId": 1128,
				"facilityLevelOfCareCode": "A001",
				"facilityLevelOfCareName": "3% Admission Fee",
				"sortOrder": 24,
				"perDiemOperatingCost": 0,
				"minRevenueAmount": 0,
				"minRevenueFlatRate": true,
				"facilityLocRlos":{
					"clientFacilityId": 100121,
					"facilityLevelOfCareId": 5352,
					"facilityLocRlosId": 865,
					"losDays": 1,
				},
				"facilityPayorLocRateLos":{
					"cfgPayorPlanId": 1,
					"clientFacilityId": 100121,
					"effectiveDate": "2023-01-01",
					"entryType": "payer",
					"facilityLevelOfCareId": 5352,
					"facilityPayorLocRateLosId": 5930,
					"facilityPayorPlanId": 1,
					"isCovered": false,
					"losDays": 0,
					"pdrRate": 0.03
				},
				"vobClassificationId": undefined,
				"thirdPartyAverageInnLos": undefined,
				"thirdPartyAverageInnPdr": undefined,
				"thirdPartyAverageOnnLos": undefined,
				"thirdPartyAverageOnnPdr": undefined,
				"manualRatesLos": {
					"losDays": 0,
					"pdrRate": 0.03,
				  },
				"scaRatesLos":{
					 "pdrRate": 0,
					 "losDays": 0
				},
				"selectedRateLos":{
					 "pdrRate": 0,
					 "losDays": 0.03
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
		 "thirdPartyPayerStatus":{
				"name": "",
				"value": ""
		 },
		 "facility": {
				"facilityId": null,
				"facilityName": ""
		 },
		 "priorThirdPartyLevelsOfCare":[],
		 "priorFacilityLevelsOfCare":[]
	},
	"financialAssistance":{
		 "isValid": true,
		 "inValidReason":"",
		 "houseHoldSize": 3,
		 "patientIncomeExpenses":{
				"income":10000,
				"expenses":6000,
				"incomeSources":[
					 "businessIncome",
					 "investmentIncome",
					 "retirementIncome",
					 "wagesAndEarnings"
				]
		 },
		 "scholarshipName":"Level 1 Scholarship",
		 "natlPovertyThreshold":23030,
		 "clientFplApprovalThreshold":200,
		 "clientIncomeExpenseThreshold":60,
		 "capacityToPayScore":4,
		 "incomeVerificationScore":8,
		 "disposableIncome":180.0539,
		 "retirementIncome":26.3543,
		 "businessIncome":9.668,
		 "avgWealthIncome":119.9059,
		 "scholarshipPercentage":0.25,
		 "qualifiesForAssistance":true
	},
	"priorCareAdjustmentPfr": 2131.585,
	"totalEstimatedPfr": 2131.585,
	"planYearCrossover":{
		 "hasPlanYearCrossover":false
	},
	"selectedPFRName": "Test Estimate with all available data fields",
	"selectedLevelsOfCareFacilityType": "selected",
	"financialAssistanceAdjustmentPfr": 0,
	"finPay": {},
	"pfrEstimateId": 7468,
}