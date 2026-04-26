export interface ClientReferralSource {
    clientReferralSourceId?: number;
    clientId?: number;
    clientReferralSourceName: string | undefined;
}

//used for the checkbox list of Facility Referral Source Modal Dialog
export interface ClientReferralSourceForm {
    clientReferralSourceId: number;
    clientId?: number;
    clientReferralSourceName: string;
    isChecked: boolean;
}

export interface SelectedFacilityReferralSource {
    facilityId: number | undefined;
    clientReferralSourceId: number | undefined;
    facilityReferralSourceId: number | undefined;
    clientId: number | undefined;
    facilityReferralSourceName: string;
    clientReferralSourceName: string | undefined;
}

export interface FacilityLOCReferralSource {
    clientId: number | undefined;
    facilityLocReferralSourceId: number | undefined;
    facilityReferralSourceId?: number | undefined;
    facilityLevelOfCareId: number | undefined;
    locReferralRevenue: number;
    clientFacilityId: number  | undefined;
    facilityReferralSourceName: string | undefined;
    levelOfCareName?: string
}

export interface FacilityLOCReferralSourceForm {
    clientId: number | undefined;
    facilityLocReferralSourceId: number | undefined;
    facilityReferralSourceId: number | undefined;
    facilityLevelOfCareId: number | undefined;
    locReferralRevenue: number;
    clientFacilityId: number  | undefined;
    facilityReferralSourceName: string | undefined;
    levelOfCareName: string | null | undefined;
    levelOfCareCode: string | null | undefined;
}

//used for Facility Modal Dialog
export interface FacilityReferralSourceForm {
    facilityId: number;
    clientReferralSourceId: number;
    facilityReferralSourceId: number;
    clientId: number;
    facilityReferralSourceName: string | undefined;
    clientReferralSourceName: string;
    selectedReferralSourceTypeModal: string;
    selectedClientReferralSources: ClientReferralSourceForm[];
}

export interface FacilityReferralSourceModel {
    clientFacilityId: number | undefined;
    clientReferralSourceId: number | undefined;
    facilityReferralSourceId: number | undefined;
    facilityReferralSourceName: string;
    clientId?: number | undefined;
}

