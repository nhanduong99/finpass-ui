import { emptyPaymentMethod, PaymentMethod } from "./payment-method";
import { emptyPaymentType, PaymentType } from "./payment-type";

export interface PaymentDetail {
  paymentMethods: PaymentMethod[],
  paymentType: PaymentType
}

export const emptyPaymentDetail = {
  paymentMethods: [emptyPaymentMethod],
  paymentType: emptyPaymentType
}