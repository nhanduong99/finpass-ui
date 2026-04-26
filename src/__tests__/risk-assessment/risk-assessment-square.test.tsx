import { riskAssessmentFormState } from "../../mock-data/square-medical-group-mock-data/risk-assessment-form-state";
import { clientLevelsOfCareState } from "../../mock-data/square-medical-group-mock-data/client-levels-of-care-state";
import { estimatorState } from "../../mock-data/square-medical-group-mock-data/estimator-state";
import { facilitiesState } from "../../mock-data/square-medical-group-mock-data/facilities-state";
import { mergedReferralSourceData } from "../../mock-data/square-medical-group-mock-data/merged-referral-source-data";
import { mergedRiskClassSettings } from "../../mock-data/square-medical-group-mock-data/merged-risk-class-settings";
import { vobClassificationsState } from "../../mock-data/square-medical-group-mock-data/vob-classifications-state";
import { vobState } from "../../mock-data/square-medical-group-mock-data/vob-state";
import { riskThresholdData } from "../../mock-data/square-medical-group-mock-data/risk-threshold-data";
import { clientPayerClaimRatesState } from "../../mock-data/square-medical-group-mock-data/client-payer-claim-rates-state";
import { singleRiskAssessmentConfiguration } from "../../mock-data/square-medical-group-mock-data/risk-assessment-config-settings";
import { clientDeficiencyNotificationState } from "../../mock-data/square-medical-group-mock-data/client-deficiency-notification-state";
import { FacilityRiskAssessment, EditedFacilityCensus } from "../../admissions-advisor/models/risk-assessment";
import { riskAssessmentUtils } from "../../admissions-advisor/utils/risk-assessment-utils";

const editedFacilityCensus: EditedFacilityCensus[] = [];
const facilityRiskAssessment: FacilityRiskAssessment[] =
riskAssessmentUtils.makeMultiFacilityRiskAssessments(
	facilitiesState,
	riskAssessmentFormState,
	vobState,
	estimatorState,
	clientLevelsOfCareState,
	riskThresholdData,
	mergedRiskClassSettings,
	clientPayerClaimRatesState,
	singleRiskAssessmentConfiguration,
	clientDeficiencyNotificationState,
	mergedReferralSourceData,
	false,
	vobClassificationsState,
	editedFacilityCensus
);

test("risk assessment Days to Reimbursement", () => {
  expect(facilityRiskAssessment[0]?.daysToReimbursement.value).toEqual(2.5974025974025974);
});

test("risk assessment PFR As a Percentage of Adjusted Charges", () => {
  expect(facilityRiskAssessment[0]?.pfrRiskSettings.value).toEqual(17.695596408721677);
});

test("risk assessment Estimated Adjusted Charges", () => {
  expect(facilityRiskAssessment[0]?.estAdjChgs).toEqual(11695);
});

test("risk assessment EIV", () => {
  expect(facilityRiskAssessment[0]?.estInsVal).toEqual(9625.5);
});

test("risk assessment EIV Deficiency", () => {
  expect(facilityRiskAssessment[0]?.eivDeficiency).toEqual(22374.5);
});

test("risk assessment PFR", () => {
  expect(facilityRiskAssessment[0]?.pfr).toEqual(2069.5);
});

test("risk assessment NPR", () => {
  expect(facilityRiskAssessment[0]?.netPatientRevenueEst).toEqual(8970.98);
});

test("risk assessment NPR Deficiency", () => {
  expect(facilityRiskAssessment[0]?.netPatientRevenueDeficiency).toEqual(23029.02);
});

test("risk assessment Patient Episode Margin", () => {
  expect(facilityRiskAssessment[0]?.patientEpisodeMargin.toFixed(2)).toEqual("75.48");
});

test("risk assessment Referral Source Revenue", () => {
  expect(facilityRiskAssessment[0]?.referralSourceRisk.value).toEqual(3750);
});

test("risk assessment Variable Cost Coverage Percent", () => {
	expect(facilityRiskAssessment[0]?.variableCostCoveragePercent).toEqual(22041.7199017199);
})

test("risk assessment Total Variable Costs", () => {
	expect(facilityRiskAssessment[0]?.totalVariableCost).toEqual(40.7);
})

test("risk assessment Minimum Down Payment", () => {
	expect(facilityRiskAssessment[0]?.minimumDownPayment).toEqual(0)
})


