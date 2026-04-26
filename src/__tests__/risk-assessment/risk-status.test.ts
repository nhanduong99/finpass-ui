import { AdmitStatus } from "src/admissions-advisor/models/risk-assessment";
import { riskAssessmentUtils } from "src/admissions-advisor/utils/risk-assessment-utils";

describe("Risk Status", () => {
    test("Fast", () => {
        const status = riskAssessmentUtils.determineAdmitStatus(12000, 6000, 4000, 4800)
        expect(status).toEqual(AdmitStatus.fast)
    })

    test("Admit", () => {
        const status = riskAssessmentUtils.determineAdmitStatus(4000, 6000, 5000, 4800)
        expect(status).toEqual(AdmitStatus.admit)
    })

    test("Pending", () => {
        const status = riskAssessmentUtils.determineAdmitStatus(4000, 4000, 6000, 4800)
        expect(status).toEqual(AdmitStatus.pending)
    })

    test("No Admit", () => {
        const status = riskAssessmentUtils.determineAdmitStatus(4000, 6000, 9000, 4800)
        expect(status).toEqual(AdmitStatus.noAdmit)
    })

    test("Null", () => {
        const status = riskAssessmentUtils.determineAdmitStatus(0, 0, 0, 4800)
        expect(status).toEqual(null)
    })
})