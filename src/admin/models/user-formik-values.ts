import {UserInfoClient} from './user-info-client';

export interface userFormikValues {
    userId: number;
    isEditMode: boolean;
    firstName: string;
    lastName: string;
    email: string;
    confirmEmail: string;
    phoneNumber: string;
    confirmPhone: string;
    isActive: boolean;
    domainAccess: boolean;
    role: number;
    clients: Record<string, UserInfoClient>;
    accessAllClients: boolean;
    saveButtonText: string;
    isSSO:boolean;
    timingRisk?: number[];
    accessAllTimingRisks: boolean
  }