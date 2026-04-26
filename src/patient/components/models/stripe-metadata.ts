export interface StripeMetadata {
  metaData_encounterId?: string,
  metaData_nameOnCard?: string,
  metaData_paymentMethodType?: string,
  metaData_payorId?: string,
  isRecurring?: boolean,
  isDown?: boolean,
  isMonthly?: boolean,
  isSplit?: boolean
}
