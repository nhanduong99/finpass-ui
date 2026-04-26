export interface AxiosDownloadPayload {
  dataId?: any;
  customHeader?: {[key: string]: string};
  url: string;
}