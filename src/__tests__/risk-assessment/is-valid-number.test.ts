import { riskAssessmentUtils } from "src/admissions-advisor/utils/risk-assessment-utils";

const {
    isValidNumber
} = riskAssessmentUtils

describe("Is valid number", () => {
    test("No negative numbers", () => {
        expect(isValidNumber(-1)).toEqual(false)
    })

    test("Runtime case, no negative string numbers", () => {
        // @ts-ignore
        expect(isValidNumber("-1")).toEqual(false)
    })

    test("Runtime case, no strings words", () => {
        // @ts-ignore
        expect(isValidNumber("hello")).toEqual(false)
    })

    test("Converts string to number", () => {
        // @ts-ignore
        expect(isValidNumber("4")).toEqual(true)
    })

    test("No null or undefined", () => {
        expect(isValidNumber(undefined)).toEqual(false)
        expect(isValidNumber(null)).toEqual(false)
    })
})