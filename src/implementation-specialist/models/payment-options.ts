export interface PaymentOption {
  paymentName: string,
  paymentValue: boolean
  paymentId: string,
};

export const emptyPaymentOption = {
  paymentName: '',
  paymentValue: false,
  paymentId: '1',
};