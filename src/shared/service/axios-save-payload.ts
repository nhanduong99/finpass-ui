export interface AxiosSavePayload {
    dataToSave?: any;
    dataId?: any;
    isPatch?: boolean;
    customHeader?: {[key: string]: string};
    url: string;
    signal?: AbortSignal
}