import { riskAssessmentUtils } from "src/admissions-advisor/utils/risk-assessment-utils";
const facilityRiskClassSettings = [
    {
      "clientFacilityId": 100121,
      "riskClassId": 1,
      "riskClassCleared": 85,
      "riskClassHre": 40
    },
    {
      "clientFacilityId": 100121,
      "riskClassId": 2,
      "riskClassCleared": 40,
      "riskClassHre": 80 
    },
    {
      "clientFacilityId": 100121,
      "riskClassId": 3,
      "riskClassCleared": 20,
      "riskClassHre": 50
    },
    {
      "clientFacilityId": 100121,
      "riskClassId": 4,
      "riskClassCleared": 1,
      "riskClassHre": 1
    },
    {
      "clientFacilityId": 100121,
      "riskClassId": 5,
      "riskClassCleared": 50,
      "riskClassHre": 25
    },
    {
      "clientFacilityId": 100121,
      "riskClassId": 6,
      "riskClassCleared": 70,
      "riskClassHre": 50
    },
    {
      "clientFacilityId": 100121,
      "riskClassId": 7,
      "riskClassCleared": 0,
      "riskClassHre": 0
    },
    {
      "clientFacilityId": 100121,
      "riskClassId": 8,
      "riskClassCleared": 0,
      "riskClassHre": 0
    },
    {
      "clientFacilityId": 100121,
      "riskClassId": 9,
      "riskClassCleared": 0,
      "riskClassHre": 0
    },
    {
      "clientFacilityId": 100121,
      "riskClassId": 10,
      "riskClassCleared": 0,
      "riskClassHre": 0
    },
    {
      "clientFacilityId": 100121,
      "riskClassId": 11,
      "riskClassCleared": 0,
      "riskClassHre": 0
    },
    {
      "clientFacilityId": 100121,
      "riskClassId": 12,
      "riskClassCleared": 0,
      "riskClassHre": 0
    },
    {
      "clientFacilityId": 100121,
      "riskClassId": 13,
      "riskClassCleared": 0,
      "riskClassHre": 0
    },
    {
      "clientFacilityId": 100121,
      "riskClassId": 14,
      "riskClassCleared": 0,
      "riskClassHre": 0
    }
  ]
const clientPayerClaimRates = [
    {
      "clientPayorClaimrateId": 136,
      "clientId": 100093,
      "cfgPayorId": 7,
      "cfgPayorPlanId": null,
      "claimRatePct": 95,
      "createUserId": "finpay-qa-admin@finpay.net",
      "createDt": "2023-03-10T14:24:33.770Z",
      "lastUpdateUserId": null,
      "lastUpdateDt": null,
      "lastFunctionName": null
    },
    {
      "clientPayorClaimrateId": 137,
      "clientId": 100093,
      "cfgPayorId": 4,
      "cfgPayorPlanId": null,
      "claimRatePct": 95,
      "createUserId": "finpay-qa-admin@finpay.net",
      "createDt": "2023-03-10T15:34:40.567Z",
      "lastUpdateUserId": null,
      "lastUpdateDt": null,
      "lastFunctionName": null
    },
    {
      "clientPayorClaimrateId": 138,
      "clientId": 100093,
      "cfgPayorId": null,
      "cfgPayorPlanId": 13,
      "claimRatePct": 90,
      "createUserId": "finpay-qa-admin@finpay.net",
      "createDt": "2023-03-10T15:35:08.869Z",
      "lastUpdateUserId": null,
      "lastUpdateDt": null,
      "lastFunctionName": null
    },
    {
      "clientPayorClaimrateId": 118,
      "clientId": 100093,
      "cfgPayorId": 6,
      "cfgPayorPlanId": null,
      "claimRatePct": 22,
      "createUserId": "finpay-qa-admin@finpay.net",
      "createDt": "2023-03-06T16:50:00.565Z",
      "lastUpdateUserId": "finpay-qa-admin@finpay.net",
      "lastUpdateDt": "2023-03-06T16:50:37.499Z",
      "lastFunctionName": null
    },
    {
      "clientPayorClaimrateId": 93,
      "clientId": 100093,
      "cfgPayorId": 27,
      "cfgPayorPlanId": null,
      "claimRatePct": 95,
      "createUserId": "finpay-qa-admin@finpay.net",
      "createDt": "2023-03-01T18:08:38.319Z",
      "lastUpdateUserId": null,
      "lastUpdateDt": null,
      "lastFunctionName": null
    },
    {
      "clientPayorClaimrateId": 94,
      "clientId": 100093,
      "cfgPayorId": null,
      "cfgPayorPlanId": 83,
      "claimRatePct": 75,
      "createUserId": "finpay-qa-admin@finpay.net",
      "createDt": "2023-03-01T18:10:55.465Z",
      "lastUpdateUserId": null,
      "lastUpdateDt": null,
      "lastFunctionName": null
    },
    {
      "clientPayorClaimrateId": 95,
      "clientId": 100093,
      "cfgPayorId": null,
      "cfgPayorPlanId": 6,
      "claimRatePct": 75,
      "createUserId": "riva.Inocencio+Admin@finpay.net",
      "createDt": "2023-03-01T19:47:35.680Z",
      "lastUpdateUserId": "riva.Inocencio+Admin@finpay.net",
      "lastUpdateDt": "2023-03-01T19:48:57.003Z",
      "lastFunctionName": null
    },
    {
      "clientPayorClaimrateId": 242,
      "clientId": 100093,
      "cfgPayorId": 8,
      "cfgPayorPlanId": null,
      "claimRatePct": 3,
      "createUserId": "finpay-qa-admin@finpay.net",
      "createDt": "2023-03-24T13:18:54.661Z",
      "lastUpdateUserId": null,
      "lastUpdateDt": null,
      "lastFunctionName": null
    },
    {
      "clientPayorClaimrateId": 96,
      "clientId": 100093,
      "cfgPayorId": 2,
      "cfgPayorPlanId": null,
      "claimRatePct": 50,
      "createUserId": "riva.Inocencio+Admin@finpay.net",
      "createDt": "2023-03-01T19:50:12.133Z",
      "lastUpdateUserId": "robinson.fanio@finpay.net",
      "lastUpdateDt": "2023-04-06T14:53:52.564Z",
      "lastFunctionName": null
    },
    {
      "clientPayorClaimrateId": 117,
      "clientId": 100093,
      "cfgPayorId": 1,
      "cfgPayorPlanId": null,
      "claimRatePct": 76,
      "createUserId": "finpay-qa-admin@finpay.net",
      "createDt": "2023-03-06T16:49:36.037Z",
      "lastUpdateUserId": "finpay-qa-admin@finpay.net",
      "lastUpdateDt": "2023-05-02T17:27:52.313Z",
      "lastFunctionName": null
    },
    {
      "clientPayorClaimrateId": 1504,
      "clientId": 100093,
      "cfgPayorId": null,
      "cfgPayorPlanId": 2,
      "claimRatePct": 80,
      "createUserId": "riva.inocencio+admin2@finpay.net",
      "createDt": "2024-02-07T18:47:20.631Z",
      "lastUpdateUserId": null,
      "lastUpdateDt": null,
      "lastFunctionName": null
    }
  ]

describe("Calculate net patient revenue estiamte", () => {
    describe("Claim rate 1, risk class 2, cleared false", () => {
        test("Should calculate with rates and risk class found not cleared (high risk)", () => {
            const netPatientRevenue = riskAssessmentUtils.calcNetPatientRevenueEstimate(
                100121, // facilityId
                1, // payer id
                1, // plan id
                2, // selected risk class id
                2000, // pfr
                10000, // estimated insurance value
                false, // is cleared
                facilityRiskClassSettings,
                clientPayerClaimRates 
            )
            expect(netPatientRevenue).toEqual(9200)
        })

        test("Should calculate with rates and risk class found, cleared (not high risk)", () => {
            const netPatientRevenue = riskAssessmentUtils.calcNetPatientRevenueEstimate(
                100121,
                1,
                1,
                2,
                2000,
                10000,
                true,
                facilityRiskClassSettings,
                clientPayerClaimRates 
            )
            expect(netPatientRevenue).toEqual(8400)
        })
        
        test("Should calculate without claim rate found (Payer doesn't pay)", () => {
            const netPatientRevenue = riskAssessmentUtils.calcNetPatientRevenueEstimate(
                100121,
                1,
                1,
                2,
                2000,
                10000,
                false,
                facilityRiskClassSettings,
                []
            )
            expect(netPatientRevenue).toEqual(1600)
        })

        test("Should calculate without risk class rate found (Patient doesn't pay)", () => {
            const netPatientRevenue = riskAssessmentUtils.calcNetPatientRevenueEstimate(
                100121,
                1,
                1,
                2,
                2000,
                10000,
                false,
                [],
                clientPayerClaimRates
            )
            expect(netPatientRevenue).toEqual(7600)
        })
    })
})