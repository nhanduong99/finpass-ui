export interface ClientStatusCardViewModel {
    clientBusinessRuleId: number;
    clientContactUserName: string;
    clientId: number;
    clientName: string;
    implSpecialistUserName: string;
    isActive: boolean;
    isMultiFacility: boolean;
    parentEntity: {
      entityName: string;
      parentEntityId: number;
    };
    primaryContactId: number;
    responsiblePartyTypeId: number;
    websiteUrl: string;
    workflowId: number;
    workflowName: string;
    workflowStatus: WorkflowStatus;
    workflowSubStatus: WorkflowSubStatus;
    clientFacilities?: ClientFacility[];
    clientCrm?: ClientCrm[];
    paymentProgramVersion?: number;
    finadvisorTakePayment?: boolean;
  }

  export interface WorkflowStatus {
    workflowStatusId: number,
    workflowId: number,
    statusName: string,
    processOrder: number,
    priority: number
  }

  export interface WorkflowSubStatus {
    workflowSubStatusId: number,
    workflowId: number,
    subStatusName: string,
    processOrder: number,
    priority: number
  }

  export interface ClientFacility {
    facilityId: number,
    facilityName: string,
  }

  export interface ClientCrm {
    clientId?: number,
    clientFacilityId?: number,
    crmTypeId?: number,
    isIntEnabled?: boolean,
    isPolledInt?: boolean,
    isEventInt?: boolean,
    preadmitTypeId?: number,
    admitTypeId?: number,
    isAdmitIntEnabled?: boolean,
    isPooledAdmitInt?: boolean,
    crmType: CrmType,
    preadmitCrmObjectType: CrmObjectType,
    admitCrmObjectType: CrmObjectType,
    isCrmCommentEnabled?: boolean,
    isVobUpdateEnabled?: boolean,
  }

  export interface CrmType {
    crmTypeSlug?: string;
    crmName?: string
  }

  export interface CrmObjectType {
    crmObjectTypeId?: number,
    crmTypeId?: number,
    crmObjectTypeSlug?: string,
    crmObjectApiName?: string,
    crmObjectName?: string,
  }