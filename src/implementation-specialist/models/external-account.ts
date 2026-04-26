export interface ExternalAccountDetails {
    ssn: string;
    birthDate: Date | null | string;
    bankName: string;
    routingNumber: string;
    accountNumber: string;
}

export interface ExternalAccountForm extends ExternalAccountDetails {
    idDocFront: string;
    idDocBack: string;
    retypeAccountNumber: string;
}

export interface ExternalAccountFormPayload {
    clientId: number;
    facilityId: number;
    formData: FormData;
}