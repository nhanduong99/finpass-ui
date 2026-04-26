/* istanbul ignore file */

import { RiskAssessmentForm } from "../../admissions-advisor/models/risk-assessment";

export const riskAssessmentFormState: RiskAssessmentForm = {
	"isValid": true,
	"facility":{
		 "facilityId": 100121,
		 "facilityName": "SMG"
	},
	"facilityIds": [100121, 104055, 104056, 104057],
	"payorRisk": {
		 "payorRiskId": 1,
		 "payorRiskName": "In Network"
	},
	"timingRisk": {
		"timingRiskId": 1,
		"timingRiskName": "Precare"
	},
	"riskClass":{
		 "riskClassId": 2,
		 "riskClassName": "Risk Class 2: In Network High PFR"
	},
	"referralSource":{
		"facilityReferralSourceId": 40,
		"facilityReferralSourceName": "Facility Level Test",
	},
	"compareBest": false,
	"showCleared": true,
	"facilityCensus": 80
}