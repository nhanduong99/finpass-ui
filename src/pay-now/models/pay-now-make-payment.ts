export interface PayNowMakePaymentRequest {
    clientFacilityId: number;
    externalPaymentMethodId: string | null;
    externalTokenPaymentId: string | null;
    paymentAmt: number | null;
    receiptEmail: string | null;
    nameOnCard: string | null;
    
    patientFirstName: string | null;
    patientMiddleName: string | null;
    patientLastName: string | null;
    patientEmail: string | null;
    patientPrimaryPhoneNum: string | null;
    patientAddress1: string | null;
    patientAddress2: string | null;
    patientCity: string | null;
    patientStateId: number | null;
    patientZipCode: string | null;
    clientPatientBillingId: string | null;

    billingFirstName: string | null;
    billingMiddleName: string | null;
    billingLastName: string | null;
    billingEmail: string | null;
    billingPrimaryPhoneNum: string | null;
    billingAddress1: string | null;
    billingAddress2: string | null;
    billingCity: string | null;
    billingStateId: number | null;
    billingZipCode: string | null;


    paymentMethodTypeId: number | null;
    isManual: boolean;
    isAuthExpired: boolean;

    clientsPatientAccountId?: string | null;
    clientsPatientIOCId?: string | null;
    paymentChannelId?: number | null;
    extClientFacilityId?: string | null;
    userName?: string;
    paymentReason?: string;    
  }

  export interface PayNowMakePaymentResponse {
    paymentId: number | null | undefined;
    paymentStatus: string | null | undefined;
    paymentStatusMessage: string | null | undefined;
    extPaymentID?: string | null | undefined;
    paymentCaptureDate?: string | null | undefined;
  }
