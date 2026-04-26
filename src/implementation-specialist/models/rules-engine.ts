import { emptyPaymentOption, PaymentOption } from "./payment-options";
export interface RulesEngine {
  facilityName: string,
  facilityId: number,
  paymentOptions: PaymentOption[];
};

export const emptyRulesEngine: RulesEngine =
{
  facilityName: "",
  facilityId: 0,
  paymentOptions: [
    emptyPaymentOption
  ]
}



