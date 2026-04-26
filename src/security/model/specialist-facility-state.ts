import { ImplementationFacility, emptyImplementationFacility } from "../../implementation-specialist/components/implementation-clients/details/models/implementation-facility";
export class SpecialistFacilityState {
  facilities!: ImplementationFacility[]
}
export const emptySpecialistFacilityState = {
  facilities: [emptyImplementationFacility],
}