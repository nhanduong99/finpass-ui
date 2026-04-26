import { riskAssessmentUtils } from "src/admissions-advisor/utils/risk-assessment-utils";

describe("Calculate Variable Cost", () => {
    test("Should return all calculations correctly", () => {
        const result = riskAssessmentUtils.calculateVariableCost(
            2693076, // monthly operating cost (config)
            120, // bed capacity (config)
            76, // monthly variable cost percent (config)
            27, // length of stay (estimate)
            9724.18 // net patient revenue (calcNetPatientRevenueEstimate)
        )
        expect(result.totalMonthlyVariableCost).toEqual(2046737.76)
        expect(result.monthlyVariableCostPerBedPerDay).toEqual(568.5382666666667)
        expect(result.variableCostCoveragePercent).toEqual(63.34750639150437)
        expect(result.totalVarialbeCost).toEqual(15350.5332)
    })
})