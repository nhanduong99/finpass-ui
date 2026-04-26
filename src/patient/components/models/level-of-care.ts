// TODO: LevelOfCare will soon just be a string value. No need for interface
export interface LevelOfCare {
  levelOfCareId: number;
  levelOfCareDesc: string;
}

export const emptyLevelOfCare: LevelOfCare = {
  levelOfCareId: 0,
  levelOfCareDesc: ''
}

