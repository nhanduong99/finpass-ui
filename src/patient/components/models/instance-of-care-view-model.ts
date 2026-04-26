
import { RiskClass } from "../../../shared/model/risk-class";
import { PayorRisk, TimingRisk } from "../../../shared/model/timing-and-payor-risk";
import { ClientType} from "./patient-encounter";
import {TypeOfCare} from "../../../shared/model/type-of-care";
import {Workflow} from '../../../shared/model/client';

export interface InstanceOfCareViewModel {
  patientEncounterId: number;
  patientId: number;
  clientId: number;
  clientName: string;
  facilityId: number;
  facilityName: string;
  hasChampions: false;
  clientsPatientAccountId: string;
  clientsPatientIOCId: string;
  instanceCreateDt: string;
  pfrAmt: string;
  levelOfCare?: string;
  timingRisk: TimingRisk;
  payorRisk: PayorRisk;
  riskClass: RiskClass;
  typeOfCare: TypeOfCare;
  admissionDt?: string;
  dischargeDt?: string;
  paidToPatient: boolean;
  client?: ClientType;
  workflow?: Workflow
}

