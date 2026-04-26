import { Vob } from "src/admissions-advisor/models/vob";
import { PatientEncounter } from "src/patient/components/models/patient-encounter";
import { Estimate } from "src/admissions-advisor/models/estimator";
import { FacilityRiskAssessment } from "src/admissions-advisor/models/risk-assessment";

export interface CompletePatientComment {
    client: {
        clientId: Vob['client']['clientId'];
        clientName: Vob['client']['clientName']; 
    };
    facility: {
        facilityId: Vob['facility']['facilityId'];
        facilityName: Vob['facility']['facilityName']; 
    };
    clientsPatientAccountId: PatientEncounter['clientsPatientAccountId'];
    clientsPatientIocId: PatientEncounter['clientsPatientIOCId'];
    vob: Vob;
    estimate: Estimate;
    patientEncounter: PatientEncounter
    riskAssessment: FacilityRiskAssessment | null
}