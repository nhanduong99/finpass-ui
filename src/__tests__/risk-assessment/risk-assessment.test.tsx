import { riskAssessmentFormState } from "../../mock-data/risk-assessment-form-state";
import { clientLevelsOfCareState } from "../../mock-data/client-levels-of-care-state";
import { estimatorState } from "../../mock-data/estimator-state";
import { facilitiesState } from "../../mock-data/facilities-state";
import { mergedReferralSourceData } from "../../mock-data/merged-referral-source-data";
import { mergedRiskClassSettings } from "../../mock-data/merged-risk-class-settings";
import { vobClassificationsState } from "../../mock-data/vob-classifications-state";
import { vobState } from "../../mock-data/vob-state";
import { riskThresholdData } from "../../mock-data/risk-threshold-data";
import { clientPayerClaimRatesState } from "../../mock-data/client-payer-claim-rates-state";
import { apolloMultipleFacilityConfiguration } from "../../mock-data/risk-assessment-config-mulitiple-facilities";
import { clientDeficiencyNotificationState } from "../../mock-data/client-deficiency-notification-state";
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
	apolloMultipleFacilityConfiguration,
	clientDeficiencyNotificationState,
	mergedReferralSourceData,
	false,
	vobClassificationsState,
	editedFacilityCensus
);

test("risk assessment Days to Reimbursement", () => {
  expect(facilityRiskAssessment[0]?.daysToReimbursement.value).toEqual(2.5);
});

test("risk assessment Estimated Adjusted Charges", () => {
  expect(facilityRiskAssessment[0]?.pfrRiskSettings.value).toEqual(41.02564102564102);
});

test("risk assessment PFR As a Percentage of Adjusted Charges", () => {
  expect(facilityRiskAssessment[0]?.estAdjChgs).toEqual(19500);
});

test("risk assessment EIV", () => {
  expect(facilityRiskAssessment[0]?.estInsVal).toEqual(11500);
});

test("risk assessment EIV Deficiency", () => {
  expect(facilityRiskAssessment[0]?.eivDeficiency).toEqual(11750);
});

test("risk assessment PFR", () => {
  expect(facilityRiskAssessment[0]?.pfr).toEqual(8000);
});

test("risk assessment NPR", () => {
  expect(facilityRiskAssessment[0]?.netPatientRevenueEst).toEqual(8625);
});

test("risk assessment NPR Deficiency", () => {
  expect(facilityRiskAssessment[0]?.netPatientRevenueDeficiency).toEqual(14625);
});

test("risk assessment Patient Episode Margin", () => {
  expect(facilityRiskAssessment[0]?.patientEpisodeMargin.toFixed(2)).toEqual("44.12");
});

test("risk assessment Referral Source Revenue", () => {
  expect(facilityRiskAssessment[0]?.referralSourceRisk.value).toEqual(1250);
});

test("risk assessment Variable Cost Coverage Percent", () => {
	expect(facilityRiskAssessment[0]?.variableCostCoveragePercent).toEqual(140016.23376623375);
})

test("risk assessment Total Variable Costs", () => {
	expect(facilityRiskAssessment[0]?.totalVariableCost).toEqual(6.160000000000001);
})

test("risk assessment Minimum Down Payment", () => {
	expect(facilityRiskAssessment[0]?.minimumDownPayment).toEqual(0)
})


