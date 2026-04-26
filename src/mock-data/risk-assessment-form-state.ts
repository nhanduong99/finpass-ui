/* istanbul ignore file */

import { RiskAssessmentForm } from "../admissions-advisor/models/risk-assessment";

export const riskAssessmentFormState: RiskAssessmentForm = {
	"isValid":true,
	"facility":{
		 "facilityId":100104,
		 "facilityName":"ApolloTwentyTwo"
	},
	"facilityIds":[100104],
	"payorRisk":{
		 "payorRiskId":1,
		 "payorRiskName":"In Network"
	},
	"timingRisk":{
		 "timingRiskName":""
	},
	"riskClass":{
		 "riskClassId":14,
		 "riskClassName":"Risk Class 14: BDR"
	},
	"referralSource":{
		 "facilityReferralSourceId":79,
		 "facilityReferralSourceName":"Roberts, Legros and Runte (edited)",
	},
	"compareBest":true,
	"showCleared":true,
	"facilityCensus": 88
}