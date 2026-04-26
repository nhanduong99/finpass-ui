import { StatusColors } from "../../../shared/enums";
import { emptyWorkflow, Workflow } from "../../../shared/model/client";
import { ContactCard, emptyContactCard } from "./contact-card";
import {
  emptyPayorRisk,
  emptyTimingRisk,
  PayorRisk,
  TimingRisk,
} from '../../../shared/model/timing-and-payor-risk';
import {emptyRiskClass, RiskClass} from '../../../shared/model/risk-class';
import {emptyTypeOfCare, TypeOfCare} from '../../../shared/model/type-of-care';

export interface PatientEncounterCard {
  patientId: number;
  patientEncounterId: number;
  contactCard: ContactCard;
  createDt?: string;
  patientMasterId: number;
  patientStatusDt: string;
  clientId: number;
  clientFacilityId: number;
  clientName: string;
  clientFacilityName: string;
  workflow: Workflow;
  workflowStatusDt: string;
  admissionDt: string;
  completionDueDt?: string;
  dischargeDt: string;
  cardColor: StatusColors;
  hasReminder: boolean;
  finClearanceStatus: string;
  timingRisk: TimingRisk;
  payorRisk: PayorRisk;
  riskClass: RiskClass;
  typeOfCare: TypeOfCare;
  pfrAmt: number;
}

export const emptyPatientEncounterCard = {
  patientId: 0,
  patientEncounterId: 0,
  contactCard: emptyContactCard,
  patientMasterId: 0,
  patientStatusDt: "",
  clientId: 0,
  clientFacilityId: 0,
  clientName: "",
  clientFacilityName: "",
  workflow: emptyWorkflow,
  workflowStatusDt: "",
  admissionDt: "",
  dischargeDt: "",
  cardColor: StatusColors.gray,
  hasReminder: false,
  finClearanceStatus: "",
  loginVerified: null,
  timingRisk: emptyTimingRisk,
  payorRisk: emptyPayorRisk,
  riskClass: emptyRiskClass,
  typeOfCare: emptyTypeOfCare,
  pfrAmt: 0,
};