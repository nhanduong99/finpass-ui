export interface LevelOfCare {
  paramId?: number;
  levelOfCareId: number;
  levelOfCareCode: string;
  levelOfCareName: string;
  levelOfCareDesc: string;
  lengthOfStay?: number | undefined;
  thirdPartyAverageInnLos?: number,
  thirdPartyAverageInnPdr?: number,
  thirdPartyAverageOnnLos?: number,
  thirdPartyAverageOnnPdr?: number,
  vobClassificationId?: number;
  createUserId?: string;
  createDt?: string;
  lastUpdateUserId?: string;
  lastUpdateDt?: string;
  lastFunctionName?: string;
  locType?: number
}

export interface EditlevelOfCare {
  paramId: number;
  levelOfCareId: number;
  levelOfCareCode: string;
  levelOfCareName: string;
  levelOfCareDesc: string;
  thirdPartyAverageInnLos?: number,
  thirdPartyAverageInnPdr?: number,
  thirdPartyAverageOnnLos?: number,
  thirdPartyAverageOnnPdr?: number,
  vobClassificationId?: number;
}

export interface CrmPrefilledLoC {
  locName: string;
  locCode: string;
}
