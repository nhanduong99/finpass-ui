import { riskAssessmentUtils } from "src/admissions-advisor/utils/risk-assessment-utils";

const {
   findInvalidProperties 
} = riskAssessmentUtils

describe("Find missing properties", () => {
    test("Finds missing properties that aren't a number", () => {
        const requiredProperties = [
            "a",
            "b",
            "c",
            "d",
        ]

        const isNumber = (value: any) => {
            if(typeof value !== "number") return false

            return true
        }

        const properties = {
            a: 1,
            b: "1",
            c: {}
        }

        const [missingProperties, isMissingProperties] = findInvalidProperties(properties, requiredProperties, isNumber) 
        expect(isMissingProperties).toEqual(true)
        expect(missingProperties).toEqual(["b", "c", "d"])
    })

    test("No missing properties", () => {
        const requiredProperties = [
            "a",
            "b",
            "c",
            "d",
        ]

        const isNumber = (value: any) => {
            if(typeof value !== "number") return false

            return true
        }

        const properties = {
            a: 1,
            b: 4,
            c: 7000, 
            d: 4.5
        }

        const [missingProperties, isMissingProperties] = findInvalidProperties(properties, requiredProperties, isNumber) 
        expect(isMissingProperties).toEqual(false)
        expect(missingProperties).toEqual([])
    })
})