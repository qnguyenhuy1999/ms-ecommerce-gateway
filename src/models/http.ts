import { EHttpStatusCode, EServiceResponseCode } from "@enums";

export interface IResponseService<T = Record<string, string | object> | Record<string, string | object>[] | null> {
  status: EHttpStatusCode;
  statusCode?: EServiceResponseCode;
  message: string;
  data: T;
  error?: string;
}
