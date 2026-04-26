import { Workflow } from "./client"
import { ClientFacility } from "./client-facility";
import { RespPartyType } from "../../implementation-specialist/models/resp-party-type";
import { PrimaryContact } from "./primary-contact";

export interface ParentEntity {
  parentEntityId: number;
  entityName?: string;
}

export interface ClientBusRules {
  clientBusinessRuleId: number;
  clientId: number;
  refundsIssuedBy: string;
  missedPmtsForDefault: number;
  pfrVarianceTolerance: number;
  automationFee: number;
  merchantProcessingFee: number;
  preCareFullPayMaxDiscount: number;
  postCareFullPayMaxDiscount: number;
  customDocTokenId: string;
  useClientTemplate: string;
  realTimeUpdates: boolean;
  sendPFRDocs: boolean;
  paynowFee: number;
  paynowTotalFee: number;
}

export interface CustomConfig {
  configKey: string;
  configValue: string;
  displayOrder: number;
}

export interface ClientDetail {
  clientId: number;
  clientName: string;
  incomeThreshold?: number;
  fplApprovalThreshold?: number;
  scholarshipPercentage?: number;
  isActive: boolean;
  websiteUrl?: string;
  implSpecUserName?: string;
  clientUserName?: string;
  multiFacilityFl?: boolean;
  parentEntity?: ParentEntity;
  respPartyType?: RespPartyType;
  clientBusRules?: ClientBusRules;
  primaryContact?: PrimaryContact;
  workflow?: Workflow;
  clientFacilities?: ClientFacility[];
  refundsIssuedBy?: string;
  realTimeUpdatesUrl?: string;
  raVersion?: number;
  clientStatus?: string;
  clientStatusDt?: string;
  clientComments?: string;
  workflowStatusDt?: string;
}
