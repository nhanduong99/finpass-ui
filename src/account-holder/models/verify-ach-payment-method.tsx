export interface MicrodepositVerification {
  externalPaymentMethodId: string;
  paymentMethodTypeId: number;
  externalPaymentId: string; // stripe id
  achFirstPayment: number;
  achSecondPayment: number;
  payorId?: string,
}

export interface ACHVerification {
  paymentMethods: MicrodepositVerification[]
}

export const emptyMicrodepositVerification: MicrodepositVerification = {
  externalPaymentMethodId: '',
  paymentMethodTypeId: 0,
  externalPaymentId: '',
  achFirstPayment: 0,
  achSecondPayment: 0
}

export const emptyACHVerification: ACHVerification = {
  paymentMethods: [emptyMicrodepositVerification]
}