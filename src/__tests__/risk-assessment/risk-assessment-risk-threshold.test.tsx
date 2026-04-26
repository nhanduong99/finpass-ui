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
import { apolloMultipleFacilityConfiguration, apolloMultipleClientDefaultConfiguration } from "../../mock-data/risk-assessment-config-mulitiple-facilities";
import { clientDeficiencyNotificationState } from "../../mock-data/client-deficiency-notification-state";
import { FacilityRiskAssessment } from "../../admissions-advisor/models/risk-assessment";
import { riskAssessmentUtils } from "../../admissions-advisor/utils/risk-assessment-utils";

describe("Risk Assessment Configuration Defaults", () => {

	test("Calculation respects facility specific configuration", () => {
		// with facility 100104 specific configuration
		const facilityRiskAssessmentWithFacilityConfig: FacilityRiskAssessment[] =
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
			[]
		);
	
		expect(facilityRiskAssessmentWithFacilityConfig[0]?.patientEpisodeMargin.toFixed(2)).toEqual("44.12");
	
		expect(facilityRiskAssessmentWithFacilityConfig[0]?.variableCostCoveragePercent).toEqual(140016.23376623375);
	
		expect(facilityRiskAssessmentWithFacilityConfig[0]?.totalVariableCost).toEqual(6.160000000000001);
	
		// without facility config for facility 100104
		const facilityRiskAssessmentWithoutFacilityConfig: FacilityRiskAssessment[] =
		riskAssessmentUtils.makeMultiFacilityRiskAssessments(
			facilitiesState,
			riskAssessmentFormState,
			vobState,
			estimatorState,
			clientLevelsOfCareState,
			riskThresholdData,
			mergedRiskClassSettings,
			clientPayerClaimRatesState,
			apolloMultipleClientDefaultConfiguration,
			clientDeficiencyNotificationState,
			mergedReferralSourceData,
			false,
			vobClassificationsState,
			[]
		);
	
		expect(facilityRiskAssessmentWithoutFacilityConfig[0]?.patientEpisodeMargin.toFixed(2)).toEqual("39.70");
	
		expect(facilityRiskAssessmentWithoutFacilityConfig[0]?.variableCostCoveragePercent).toEqual(815.7635467980297);
	
		expect(facilityRiskAssessmentWithoutFacilityConfig[0]?.totalVariableCost).toEqual(1057.2916666666665);
	})
})
