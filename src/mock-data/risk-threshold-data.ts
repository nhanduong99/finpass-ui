/* istanbul ignore file */

import { MultiFacilityRiskThreshold } from "../admissions-advisor/models/risk-assessment";

export const riskThresholdData: MultiFacilityRiskThreshold[] = [
	{
		 "clientFacilityId":100104,
		 "facilityRiskThresholds":[
				{
					 "facilityRiskThresholdId":null,
					 "clientFacilityId":100104,
					 "cfgRiskThresholdId":11,
					 "cfgRiskThresholdCode":"INPATREFSRCPROFITRISK",
					 "lowRisk":700,
					 "mediumRisk":700,
					 "highRisk":500
				},
				{
					 "facilityRiskThresholdId":null,
					 "clientFacilityId":100104,
					 "cfgRiskThresholdId":12,
					 "cfgRiskThresholdCode":"OUTPATREFSRCPROFITRISK",
					 "lowRisk":700,
					 "mediumRisk":700,
					 "highRisk":500
				},
				{
					 "facilityRiskThresholdId":212,
					 "clientFacilityId":100104,
					 "cfgRiskThresholdId":13,
					 "cfgRiskThresholdCode":"AMARISK",
					 "lowRisk":1,
					 "mediumRisk":2,
					 "highRisk":2
				},
				{
					 "facilityRiskThresholdId":null,
					 "clientFacilityId":100104,
					 "cfgRiskThresholdId":10,
					 "cfgRiskThresholdCode":"PROFITABILITYRISK",
					 "lowRisk":15,
					 "mediumRisk":15,
					 "highRisk":0
				},
				{
					 "facilityRiskThresholdId":69,
					 "clientFacilityId":100104,
					 "cfgRiskThresholdId":9,
					 "cfgRiskThresholdCode":"PFRCONCRISK",
					 "lowRisk":5,
					 "mediumRisk":10,
					 "highRisk":20
				}
		 ]
	},
]