import { ClientBusinessRules } from "../../shared/model/client";
import { PrimaryContact } from "../../shared/model/primary-contact";
import { ImplementationFacility } from "../components/implementation-clients/details/models/implementation-facility";
import { ParentEntity } from "./parent-entity";
import { RespPartyType } from "./resp-party-type";

export interface ImplementationClient {
  clientId: number
  clientName: string
  websiteUrl: string
  parentEntity: ParentEntity
  primaryContact: PrimaryContact
  implSpecUserName: string
  clientUserName: string
  respPartyType: RespPartyType
  clientBusRules: ClientBusinessRules
  multiFacilityFl: boolean
  clientFacilities: ImplementationFacility[]
  clientComments: string
  workflow: string
  workflowStatusDt: string
  clientStatus: string
  clientStatusDt: string
}

// actual client response object from API. (/client/:clientId/detail)