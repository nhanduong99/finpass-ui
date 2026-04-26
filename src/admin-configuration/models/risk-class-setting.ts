export interface ConfigRiskClassSetting {
	paramId?: number | undefined;
	riskClassSettingId: number | undefined;
	fpRiskClassId: number;
	riskClassName: string;
	riskClassCleared?: number;
	riskClassHre?: number;
}

export interface FinPayRiskClass {
	riskClassId: number,
	riskClassName: string
}

