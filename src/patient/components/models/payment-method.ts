export interface PaymentMethod {
  paymentMethodId?: number | string;
  externalPaymentMethodId: string;
  paymentMethodTypeId: number;
  externalPaymentId?: string;
  receiptEmail?: string;
  payorId?: number | string;
  paymentAmt?: number;
  nameOnCard?: string;
  scheduleStartDt?: string;
  externalAccountId?: number;
  externalCustomerId?: number;
  paymentTypeId?: string;
  cardPayment?: boolean;
  brand?: string;
  last4?: string;
  status?: string;
  isDefault?: Boolean;
  ach?:boolean
}

export const emptyPaymentMethod: PaymentMethod = {
  externalPaymentMethodId: '',
  paymentMethodTypeId: 0,
  externalPaymentId: '', // stripe ID
}

export const PAYMENT_METHOD_TYPES: {[key: string]: PaymentMethod} = {
  CARD: {
    externalPaymentMethodId: 'card',
    paymentMethodTypeId: 1
  },
  ACH: {
    externalPaymentMethodId: 'bank_account',
    paymentMethodTypeId: 2
  }
}
