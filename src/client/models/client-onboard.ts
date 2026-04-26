import { emptyTaxFacility, TaxFacility } from "../../shared/model/tax-facility";
import { ClientDashboard, emptyClientDashboard } from "./client-dashboard";
import { ImplementationFacility } from "../../implementation-specialist/components/implementation-clients/details/models/implementation-facility";

export interface ClientOnboard {
  clientId: number,
  clientName: string,
  clientDashboard: ClientDashboard,
  facilityData: TaxFacility[],
  clientFacilities: ImplementationFacility[]
}

export const emptyClientOnboard = {
  clientId: 0,
  clientName: "",
  clientDashboard: emptyClientDashboard,
  facilityData: emptyTaxFacility
};