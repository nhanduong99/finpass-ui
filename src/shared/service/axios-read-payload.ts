export interface AxiosReadPayload {
    dataId?: any;
    customHeader?: {[key: string]: string};
    uri?: string;
    url: string;
    signal?: AbortSignal
}
