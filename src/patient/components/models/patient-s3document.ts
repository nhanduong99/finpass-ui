export interface PatientS3document {
    documentName: string;
    s3DocumentName: string;
    nameOfDocumentUploader: string;
    timeUploadedToS3: string;
}

export const emptyPatientS3Document: PatientS3document = {
    documentName: '',
    s3DocumentName: '',
    nameOfDocumentUploader: '',
    timeUploadedToS3: '',
}