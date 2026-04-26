import { riskAssessmentUtils } from "src/admissions-advisor/utils/risk-assessment-utils";

const {
    generateMessage
} = riskAssessmentUtils

describe("Gererate message", () => {
    test("Generates message from list of missing propertiers from default empty string", () => {
        const mapping = {
            a: "Property a",
            b: "B",
            c: "C as in Camel",
            d: "Prop D"
        }
        const message = generateMessage(["b", "c", "d"], mapping)
        expect(message).toEqual(" B, C as in Camel, Prop D")
    })

    test("Generates message from list of missing propertiers prom provided string", () => {
        const mapping = {
            a: "Property a",
            b: "B",
            c: "C as in Camel",
            d: "Prop D"
        }
        const message = generateMessage(["b", "c", "d"], mapping, "Missing Properties:")
        expect(message).toEqual("Missing Properties: B, C as in Camel, Prop D")
    })

    test("Ignores missing properties that aren't in mapping", () => {
        const mapping = {
            a: "Property a",
            b: "B",
            c: "C as in Camel",
            d: "Prop D"
        }
        const message = generateMessage(["b", "c", "d", "e"], mapping, "Missing Properties:")
        expect(message).toEqual("Missing Properties: B, C as in Camel, Prop D")
    })
})