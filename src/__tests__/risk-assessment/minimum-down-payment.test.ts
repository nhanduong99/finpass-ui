import { riskAssessmentUtils } from "src/admissions-advisor/utils/risk-assessment-utils";

describe("Minimum Down Payment calc", () => {

    describe("Return 0", () => {

        test("remaining oopm is 0", () => {
            const minimumDownPayment = riskAssessmentUtils.calculateMinimumDownPayment(5000, 3000, 0, 2000, 50)
            expect(minimumDownPayment).toBe(0)
        })

        test("variable cost percent greater than 100", () => {
            const minimumDownPayment = riskAssessmentUtils.calculateMinimumDownPayment(5000, 3000, 2000, 2000, 101)
            expect(minimumDownPayment).toBe(0)
        })

        test("Remaining varable cost is negative", () => {
            const minimumDownPayment = riskAssessmentUtils.calculateMinimumDownPayment(3000, 5000, 2500, 2000, 99)
            expect(minimumDownPayment).toBe(0) 
        })
    }) 

    describe("Remaining oopm", () => {
        
        test("Returns remaining oopm", () => {
            const minimumDownPayment = riskAssessmentUtils.calculateMinimumDownPayment(5000, 3000, 1500, 2000, 99)
            expect(minimumDownPayment).toBe(1500) 
        })
    })

    describe("Remaining variable cost", () => {

        test("Returns remaining variable cost", () => {
            const minimumDownPayment = riskAssessmentUtils.calculateMinimumDownPayment(5000, 3000, 2500, 2200, 99)
            expect(minimumDownPayment).toBe(2000) 
        })
    })
})