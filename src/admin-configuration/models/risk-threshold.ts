export interface ConfigRiskThreshold {
	paramId?: number | undefined;
	riskThresholdId: number;
	riskThresholdName: string;
	riskThresholdCode: string;
	sortOrder: number;
	lowRiskDefault: number;
	mediumRiskDefault: number;
	highRiskDefault: number;
}

export interface RiskThresholdSymbols {
	fieldAdornment: string;
	lowRiskSymbol: string;
	mediumRiskSymbol: string;
	highRiskSymbol: string;
	position: number; // 0 = begin, 1 = end
}
