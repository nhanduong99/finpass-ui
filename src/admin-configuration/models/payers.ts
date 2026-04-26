export interface PayerPlans {
  payorPlanId: number;
  externalPayorPlanId: string;
  payorId: string;
  planName: string;
  planDesc: string;
  ormVersion: string;
  createUserId: string;
  createDt: string;
  lastUpdateUserId: string;
  lastUpdateDt: string;
  lastFunctionName: string;
}

export interface PayerRow {
  payorId: number;
  externalPayorId: string;
  payorName: string;
  stateCode: string;
  ormVersion: string;
  createUserId: string;
  createDt: string;
  lastUpdateUserId: string;
  lastUpdateDt: string;
  lastFunctionName: string;
  payorPlans: PayerPlans[];
}

export interface EditPayerPlans {
  paramId?: number;
  payorPlanId: number;
  externalPayorPlanId: string;
  payorId: string;
  planName: string;
  planDesc: string;
}

export interface EditPayer {
  paramId?: number;
  payorId?: number;
  externalPayorId?: string;
  payorDesc?: string;
  payorName?: string;
  stateCode?: string;
  payorPlans?: EditPayerPlans[];
}

export interface PayorModalForm {
  payerData: EditPayer;
  newPlans: EditPayerPlans[];
  editedPlans: EditPayerPlans[];
  deletedPlans: EditPayerPlans[];
}
