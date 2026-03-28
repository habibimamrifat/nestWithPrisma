export interface ApiResponseType<T = any> {
  message?: string;
  data?: T;
}
