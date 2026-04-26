export class AxiosGetPayload {
  meta!: any;
  payload!: any;
  type!: string;
  error?: ErrorMsg;
}

export class ErrorMsg {
  message?: string;
  name?: string;
  stack?: string;
}