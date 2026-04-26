/* import { StringDecoder } from "node:string_decoder"; */
import { emptyState, State } from "./state";

export class Address {
  addressId?: number;
  streetAddress1!: string;
  streetAddress2?: string;
  city!: string;
  state!: State;
  zipCode!: string;
  zipCode4?: string;
  addressType?: "Primary" | "Mailing" | "Other";
}

export const emptyAddress = {
  addressId: 0,
  city: '',
  state: emptyState,
  streetAddress1: '',
  streetAddress2: '',
  zipCode: '',
  zipCode4: '',
  addressType: "Primary" as const,
}