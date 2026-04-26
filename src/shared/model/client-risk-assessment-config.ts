export type ClientRiskAssessmentFields = {
    ormVersion: number,
    clientPatientEpisodeMarginId: number,
    isEiv: boolean,
    clientFacilityId: number | null,
    isFacilityCost: boolean,
    variableCostPct: number,
    monthlyOperatingCostIp: number,
    monthlyOperatingCostOp: number,
    bedCapacityIp: number,
    bedCapacityOp: number,
    createDt: string,
    createUserId: string,
    clientId: number,
    lastUpdateUserId: string | null,
    lastUpdateDt: string | null
}

export type ClientRiskAssessmentPostBody = {
    isEiv: boolean,
    isFacilityCost: boolean,
    variableCostPct: number,
    monthlyOperatingCostIp: number,  
    monthlyOperatingCostOp: number, 
    bedCapacityIp: number, 
    bedCapacityOp: number,
    clientFacilityId?: number;
} 