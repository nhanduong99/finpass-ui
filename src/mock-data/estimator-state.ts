/* istanbul ignore file */

import { Estimate, EstimatorBody } from "../admissions-advisor/models/estimator";
 
export const estimateMock: Estimate = {
    isActive: true,
    description: 'HAWK - SUD - PHP w/ bed, MH - PHP - 4/4/2024 5:47 pm',
    selectedPFRName: 'Total Estimated PFR',
    priorCareAdjustmentPfr: 525,
    crossoverAdjustmentPfr: 0,
    financialAssistanceAdjustmentPfr: 0,
    client: {
        clientName: 'Square Medical Group',
        clientId: 100093,
    },
    facility: {
        facilityId: 104056,
        facilityName: 'SMG Facility 3',
    },
    serviceLevel: 'inpatient',
    quoteMethod: 'avglos',
    admissionDate: 'Thu Apr 04 2024',
    selectedLevelsOfCareFacilityType: 'selected',
	riskAssessmentForm: undefined,
    selectedLevelsOfCare: [
        {
            facilityLevelOfCareId: 3573,
            clientFacilityId: 104056,
            cfgLevelOfCareId: 6,
            facilityLevelOfCareCode: 'H0035+Bed',
            facilityLevelOfCareName: 'HAWK - SUD - PHP w/ bed',
            sortOrder: 37,
            perDiemOperatingCost: 10,
            minRevenueAmount: 10,
            minRevenueFlatRate: false,
            facilityLocRlos: {
                losDays: 0,
            },
            facilityName: 'SMG Facility 3',
            facilityPayorLocRateLos: {
                facilityPayorLocRateLosId: 6698,
                facilityLevelOfCareId: 3573,
                facilityPayorPlanId: 30,
                clientFacilityId: 104056,
                effectiveDate: '2023-01-21',
                pdrRate: 30,
                losDays: 10,
                entryType: "",
                isCovered: true,
                cfgPayorPlanId: 1,
            },
            vobClassificationId: 1,
            thirdPartyAverageInnLos: 20,
            thirdPartyAverageInnPdr: 350,
            thirdPartyAverageOnnLos: 20,
            thirdPartyAverageOnnPdr: 350,
            cfgLocType: 0,
            manualRatesLos: {
                pdrRate: 30,
                losDays: 0,
            },
            scaRatesLos: {
                pdrRate: 0,
                losDays: 0,
            },
            selectedRateLos: {
                pdrRate: 30,
                losDays: 10,
            },
        },
        {
            facilityLevelOfCareId: 5372,
            clientFacilityId: 104056,
            cfgLevelOfCareId: 7,
            facilityLevelOfCareCode: 'H0036',
            facilityLevelOfCareName: 'MH - PHP',
            sortOrder: 37,
            perDiemOperatingCost: 0,
            minRevenueAmount: 0,
            minRevenueFlatRate: false,
            facilityLocRlos: {
                losDays: 0,
            },
            facilityName: 'SMG Facility 3',
            facilityPayorLocRateLos: {
                facilityPayorLocRateLosId: 6699,
                facilityLevelOfCareId: 5372,
                facilityPayorPlanId: 30,
                clientFacilityId: 104056,
                effectiveDate: '2023-01-22',
                pdrRate: 45,
                losDays: 5,
                entryType: "",
                isCovered: true,
                cfgPayorPlanId: 1,
            },
            vobClassificationId: 4,
            thirdPartyAverageInnLos: 20,
            thirdPartyAverageInnPdr: 350,
            thirdPartyAverageOnnLos: 20,
            thirdPartyAverageOnnPdr: 350,
            cfgLocType: 0,
            manualRatesLos: {
                pdrRate: 45,
                losDays: 0,
            },
            scaRatesLos: {
                pdrRate: 0,
                losDays: 0,
            },
            selectedRateLos: {
                pdrRate: 45,
                losDays: 5,
            },
        },
    ],
    hasPriorCare: true,
    hasFinancialAssistance: false,
    priorCare: {
        priorCareProvider: {
            name: '',
            value: '',
        },
        thirdPartyPayerStatus: {
            name: '',
            value: '',
        },
        facility: {
            facilityId: null,
            facilityName: '',
        },
        priorThirdPartyLevelsOfCare: [],
        priorFacilityLevelsOfCare: [],
    },
    financialAssistance: {
        isValid: false,
        inValidReason: '',
        patientIncomeExpenses: {
            incomeSources: [],
        },
        natlPovertyThreshold: 0,
        clientFplApprovalThreshold: 0,
        capacityToPayScore: 0,
        incomeVerificationScore: 0,
        disposableIncome: 0,
        retirementIncome: 0,
        businessIncome: 0,
        investmentIncome: 0,
        alimonyIncome: 0,
        avgWealthIncome: 0,
        qualifiesForAssistance: false,
        scholarshipPercentage: 0,
    },
    planYearCrossover: {
        hasPlanYearCrossover: false,
        crossoverDays: 0,
        usingPlanYearCrossoverPfr: false,
        planYearCrossoverConfirmed: false,
    },
    finPay: {
        patientId: 135299,
        patientEncounterId: 170924,
        sentDateTime: '2024-04-04T21:47:56.237Z',
    },
    crmPrefilledLoC: [],
    totalEstimatedPfr: 525,
    pfrEstimateId: 5453,
};

export const estimatorState: EstimatorBody = {
	"isActive":true,
	"description":"Arlo Parks 01/26/2023",
	"client":{
		 "clientName":"Apollo",
		 "clientId":100068
	},
	"facility":{
		 "facilityId":100104,
		 "facilityName":"ApolloTwentyTwo"
	},
	"serviceLevel":"inpatient",
	"quoteMethod":"sca",
	"admissionDate":"2022-08-05",
	"selectedLevelsOfCare":[
		 {
				"facilityLevelOfCareId":53,
				"clientFacilityId":100104,
				"cfgLevelOfCareId":1,
				"facilityLevelOfCareCode":"CPT0126",
				"facilityLevelOfCareName":"Detoxification",
				"sortOrder":1,
				"perDiemOperatingCost":750,
				"minRevenueAmount":850,
				"minRevenueFlatRate":false,
				"facilityLocRlos":{
					 "losDays":0
				},
				"facilityPayorLocRateLos":{
					 "facilityPayorLocRateLosId":16,
					 "facilityLevelOfCareId":53,
					 "facilityPayorPlanId":4,
					 "clientFacilityId":100104,
					 "effectiveDate":"2023-01-01",
					 "pdrRate":500,
					 "losDays":3,
					 "entryType":"payer",
					 "isCovered":true,
					 "cfgPayorPlanId":61
				},
				"vobClassificationId":1,
				"thirdPartyAverageInnLos":7,
				"thirdPartyAverageInnPdr":1000,
				"thirdPartyAverageOnnLos":7,
				"thirdPartyAverageOnnPdr":1000,
				"scaRatesLos":{
					 "pdrRate":600,
					 "losDays":15
				},
				"selectedRateLos":{
					 "pdrRate":600,
					 "losDays":15
				}
		 },
		 {
				"facilityLevelOfCareId":54,
				"clientFacilityId":100104,
				"cfgLevelOfCareId":3,
				"facilityLevelOfCareCode":"Res",
				"facilityLevelOfCareName":"Residential Treatment",
				"sortOrder":2,
				"perDiemOperatingCost":950,
				"minRevenueAmount":1050,
				"minRevenueFlatRate":false,
				"facilityLocRlos":{
					 "losDays":30,
					 "clientFacilityId":100104,
					 "facilityLevelOfCareId":54,
					 "facilityLocRlosId":12
				},
				"facilityPayorLocRateLos":{
					 "facilityPayorLocRateLosId":1,
					 "facilityLevelOfCareId":54,
					 "facilityPayorPlanId":1,
					 "clientFacilityId":100104,
					 "effectiveDate":"2023-01-01",
					 "pdrRate":385,
					 "losDays":7,
					 "entryType":"payer",
					 "isCovered":true,
					 "cfgPayorPlanId":24
				},
				"vobClassificationId":1,
				"thirdPartyAverageInnLos":21,
				"thirdPartyAverageInnPdr":800,
				"thirdPartyAverageOnnLos":21,
				"thirdPartyAverageOnnPdr":800,
				"scaRatesLos":{
					 "pdrRate":800,
					 "losDays":10
				},
				"selectedRateLos":{
					 "pdrRate":800,
					 "losDays":10
				}
		 },
		 {
				"facilityLevelOfCareId":123,
				"clientFacilityId":100104,
				"cfgLevelOfCareId":2,
				"facilityLevelOfCareCode":"H0014",
				"facilityLevelOfCareName":"Ambulatory Detox (Alcohol/Benzodiazepines) - Day 1",
				"sortOrder":3,
				"perDiemOperatingCost":undefined,
				"minRevenueAmount":undefined,
				"minRevenueFlatRate":undefined,
				"facilityLocRlos":{
					 "losDays":0
				},
				"facilityPayorLocRateLos":{
					 "facilityPayorLocRateLosId":70,
					 "facilityLevelOfCareId":123,
					 "facilityPayorPlanId":4,
					 "clientFacilityId":100104,
					 "effectiveDate":"2023-01-01",
					 "pdrRate":0,
					 "losDays":1,
					 "entryType":"payer",
					 "isCovered":undefined,
					 "cfgPayorPlanId":61
				},
				"vobClassificationId":1,
				"thirdPartyAverageInnLos":1,
				"thirdPartyAverageInnPdr":1000,
				"thirdPartyAverageOnnLos":1,
				"thirdPartyAverageOnnPdr":1000,
				"scaRatesLos":{
					 "pdrRate":250,
					 "losDays":10
				},
				"selectedRateLos":{
					 "pdrRate":250,
					 "losDays":10
				}
		 }
	],
	"hasPriorCare":true,
	"hasFinancialAssistance":true,
	"priorCare":{
		 "priorCareProvider":{
				"name":"Client",
				"value":"client"
		 },
		 "thirdPartyPayerStatus":{
				"name":"Average In-Network",
				"value":"innetw"
		 },
		 "facility":{
				"facilityId":100104,
				"facilityName":"ApolloTwentyTwo"
		 },
		 "priorThirdPartyLevelsOfCare":[
				
		 ],
		 "priorFacilityLevelsOfCare":[
				{
					 "facilityLevelOfCareId":3,
					 "clientFacilityId":100104,
					 "cfgLevelOfCareId":40,
					 "facilityLevelOfCareCode":"G2086",
					 "facilityLevelOfCareName":"OBOT first month",
					 "isCovered":true,
					 "isAddOnLos":false,
					 "facilityPayorLocRateLos":{
							"effectiveDate":"",
							"pdrRate":0,
							"losDays":3,
							"entryType":""
					 },
					 "thirdPartyAverageInnLos":24,
					 "thirdPartyAverageInnPdr":620,
					 "thirdPartyAverageOnnLos":24,
					 "thirdPartyAverageOnnPdr":744,
					 "vobClassificationId":14
				},
				{
					 "facilityLevelOfCareId":4,
					 "clientFacilityId":100104,
					 "cfgLevelOfCareId":21,
					 "facilityLevelOfCareCode":"99202",
					 "facilityLevelOfCareName":"E&M New Pt (15-19 min)",
					 "isCovered":true,
					 "isAddOnLos":false,
					 "facilityPayorLocRateLos":{
							"facilityPayorLocRateLosId":19,
							"facilityLevelOfCareId":4,
							"facilityPayorPlanId":18,
							"effectiveDate":"2022-11-01",
							"pdrRate":6000,
							"losDays":10,
							"entryType":"rlos"
					 },
					 "thirdPartyAverageInnLos":1,
					 "thirdPartyAverageInnPdr":79,
					 "thirdPartyAverageOnnLos":1,
					 "thirdPartyAverageOnnPdr":95,
					 "vobClassificationId":9
				},
				{
					 "facilityLevelOfCareId":53,
					 "clientFacilityId":100104,
					 "cfgLevelOfCareId":1,
					 "facilityLevelOfCareCode":"CPT0126",
					 "facilityLevelOfCareName":"Detoxification",
					 "isCovered":true,
					 "isAddOnLos":false,
					 "sortOrder":1,
					 "perDiemOperatingCost":undefined,
					 "minRevenueAmount":undefined,
					 "minRevenueFlatRate":undefined,
					 "facilityLocRlos":{
							"losDays":0
					 },
					 "facilityPayorLocRateLos":{
							"facilityPayorLocRateLosId":16,
							"facilityLevelOfCareId":53,
							"facilityPayorPlanId":4,
							"effectiveDate":"2023-01-01",
							"pdrRate":500,
							"losDays":3,
							"entryType":"payer",
							"isCovered":true
					 },
					 "vobClassificationId":1,
					 "thirdPartyAverageInnLos":7,
					 "thirdPartyAverageInnPdr":1000,
					 "thirdPartyAverageOnnLos":7,
					 "thirdPartyAverageOnnPdr":1000
				},
				{
					 "facilityLevelOfCareId":55,
					 "clientFacilityId":100104,
					 "cfgLevelOfCareId":4,
					 "facilityLevelOfCareCode":"1002 MH / H0018 MH",
					 "facilityLevelOfCareName":"Rehab",
					 "isCovered":true,
					 "isAddOnLos":false,
					 "sortOrder":0,
					 "perDiemOperatingCost":undefined,
					 "minRevenueAmount":undefined,
					 "minRevenueFlatRate":undefined,
					 "facilityLocRlos":{
							"losDays":0
					 },
					 "facilityPayorLocRateLos":{
							"facilityPayorLocRateLosId":14,
							"facilityLevelOfCareId":55,
							"facilityPayorPlanId":4,
							"effectiveDate":"2023-01-01",
							"pdrRate":355,
							"losDays":5,
							"entryType":"payer",
							"isCovered":true
					 },
					 "vobClassificationId":3,
					 "thirdPartyAverageInnLos":21,
					 "thirdPartyAverageInnPdr":800,
					 "thirdPartyAverageOnnLos":21,
					 "thirdPartyAverageOnnPdr":800
				}
		 ]
	},
	"financialAssistance":{
		 "isValid":true,
		 "inValidReason":"",
		 "houseHoldSize":3,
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
	"priorCareAdjustmentPfr":6500,
	"totalEstimatedPfr":7875,
	"planYearCrossover":{
		 "hasPlanYearCrossover":false
	},
	"selectedPFRName":"Total Estimated PFR",
	"selectedLevelsOfCareFacilityType":"selected",
	"financialAssistanceAdjustmentPfr":1746.875,
	"finPay":{
		 "patientId":100879,
		 "sentDateTime":"2023-01-09T20:00:57.061Z"
	},
	"pfrEstimateId":553,
}