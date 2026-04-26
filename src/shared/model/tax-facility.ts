import { ClientFacility, emptyClientFacility, valuedClientFacility } from "./client-facility";
export interface TaxFacility {
  taxId: string;
  facilities: ClientFacility[];
  associatedFacilities: Array<string>;
  downPayments?: string;
  transactions?: string;
  converted?: string;
  fullPayments?: string;
  paidOff?: string;
}

export const emptyTaxFacility: TaxFacility = {
  taxId: "",
  facilities: [emptyClientFacility],
  associatedFacilities: [""],
  downPayments: "",
  transactions: "",
  converted: "",
  fullPayments: "",
  paidOff: ""
}

export const valuedTaxFacility: TaxFacility = {
  taxId: "123-5684",
  facilities: [valuedClientFacility],
  associatedFacilities: ["malvern", "devon"],
  downPayments: "1",
  transactions: "2",
  converted: "3",
  fullPayments: "4",
  paidOff: "5"
}
