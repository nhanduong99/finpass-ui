import { riskAssessmentUtils } from "src/admissions-advisor/utils/risk-assessment-utils";

const riskThresholds = [
    {
      "facilityRiskThresholdId": 352,
      "clientFacilityId": 106147,
      "cfgRiskThresholdId": 2,
      "cfgRiskThresholdCode": "PFRCONCRISK",
      "lowRisk": 5,
      "mediumRisk": 20,
      "highRisk": 40
    },
    {
      "facilityRiskThresholdId": 701,
      "clientFacilityId": 106147,
      "cfgRiskThresholdId": 3,
      "cfgRiskThresholdCode": "PROFITABILITYRISK",
      "lowRisk": 25,
      "mediumRisk": 15,
      "highRisk": 5
    },
    {
      "facilityRiskThresholdId": 1568,
      "clientFacilityId": 106147,
      "cfgRiskThresholdId": 4,
      "cfgRiskThresholdCode": "INPATREFSRCPROFITRISK",
      "lowRisk": 700,
      "mediumRisk": 600,
      "highRisk": 500
    },
    {
      "facilityRiskThresholdId": 1569,
      "clientFacilityId": 106147,
      "cfgRiskThresholdId": 5,
      "cfgRiskThresholdCode": "OUTPATREFSRCPROFITRISK",
      "lowRisk": 400,
      "mediumRisk": 350,
      "highRisk": 300
    },
    {
      "facilityRiskThresholdId": 1570,
      "clientFacilityId": 106147,
      "cfgRiskThresholdId": 6,
      "cfgRiskThresholdCode": "AMARISK",
      "lowRisk": 3,
      "mediumRisk": 5,
      "highRisk": 6
    }
]

const pfrSummary = {
    "lengthOfStay": 27,
    "lengthOfStayCovered": 7,
    "lengthOfStayUnCovered": 20,
    "coveredCharges": 6650,
    "unCoveredCharges": 3000,
    "netPFR": 3545,
    "subtotalPFR": 6545,
    "totalSurcharges": 0,
    "totalPFR": 6545,
    "scholarshipAdjustedSubtotalPFR": 0,
    "scholarshipAdjustedSurcharge": 0,
    "scholarshipAdjustedTotalPFR": 0,
    "coveredSvcsPfr": 3545,
    "patientTotalCoPays": 0,
    "patientTotalCoInsurance": 345,
    "remainingDeductible": 0,
    "deductible": 3200,
    "deductibleSpent": 3200,
    "oopMax": 10000,
    "remainingOopMax": 4655,
    "includeOOPmax": true
  }

describe("Calculate PFR Risk", () => {
    test("Calculates PFR Risk for low", () => {
        const pfrSummaryMedium = {
            ...pfrSummary,
            totalPFR: 1000, 
            unCoveredCharges: 52000
        }
        const {risk, value} = riskAssessmentUtils.calcPfrRisk(pfrSummaryMedium, riskThresholds)
        expect(risk).toEqual(0)
        expect(value).toEqual(1.7050298380221656)
    })

    test("Calculates PFR Risk for medium", () => {
        const pfrSummaryMedium = {
            ...pfrSummary,
            unCoveredCharges: 32000
        }
        const {risk, value} = riskAssessmentUtils.calcPfrRisk(pfrSummaryMedium, riskThresholds)
        expect(risk).toEqual(1)
        expect(value).toEqual(16.934023285899094)
    })

    test("Calculates PFR Risk for high", () => {
        const {risk, value} = riskAssessmentUtils.calcPfrRisk(pfrSummary, riskThresholds)
        expect(risk).toEqual(2)
        expect(value).toEqual(67.82383419689118)
    })
})