/* istanbul ignore file */

import { MultiFacilityRiskThreshold } from "../../admissions-advisor/models/risk-assessment";

export const riskThresholdData: MultiFacilityRiskThreshold[] = [
	{
		 "clientFacilityId": 100121,
		 "facilityRiskThresholds":[
				{
					 "facilityRiskThresholdId": 25,
					 "clientFacilityId": 100121,
					 "cfgRiskThresholdId": 2,
					 "cfgRiskThresholdCode": "PFRCONCRISK",
					 "lowRisk": 15,
					 "mediumRisk": 30,
					 "highRisk": 30
				},
				{
					 "facilityRiskThresholdId": 1564,
					 "clientFacilityId": 100121,
					 "cfgRiskThresholdId": 3,
					 "cfgRiskThresholdCode": "PROFITABILITYRISK",
					 "lowRisk": 20,
					 "mediumRisk": 19,
					 "highRisk": 6
				},
				{
					 "facilityRiskThresholdId": 1565,
					 "clientFacilityId": 100121,
					 "cfgRiskThresholdId": 4,
					 "cfgRiskThresholdCode": "INPATREFSRCPROFITRISK",
					 "lowRisk": 700,
					 "mediumRisk": 700,
					 "highRisk": 500
				},
				{
					 "facilityRiskThresholdId": 1566,
					 "clientFacilityId": 100121,
					 "cfgRiskThresholdId": 5,
					 "cfgRiskThresholdCode": "OUTPATREFSRCPROFITRISK",
					 "lowRisk": 400,
					 "mediumRisk": 400,
					 "highRisk": 300
				},
				{
					 "facilityRiskThresholdId": 1567,
					 "clientFacilityId": 100121,
					 "cfgRiskThresholdId": 6,
					 "cfgRiskThresholdCode": "AMARISK",
					 "lowRisk": 4,
					 "mediumRisk": 6,
					 "highRisk": 7
				}
		 ]
	},
]