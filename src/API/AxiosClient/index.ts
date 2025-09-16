import axios, { AxiosRequestConfig, AxiosResponse, CancelToken } from "axios";
import { AxiosParams, AxiosRequestHeaders } from "../../Types";

const DEFAULT_TIMEOUT = 30000; // default to 30 secs

export function createApiClient(baseURL: string) {
  const axiosInstance = axios.create({
    baseURL,
    withCredentials: true,
  });

  const buildConfig = (
    params?: AxiosParams,
    headers?: AxiosRequestHeaders,
    cancelToken?: CancelToken,
  ): AxiosRequestConfig => ({
    params,
    headers: headers || {},
    timeout: DEFAULT_TIMEOUT,
    cancelToken,
  });

  return {
    get: <T>(
      url: string,
      params?: AxiosParams,
      headers?: AxiosRequestHeaders,
      cancelToken?: CancelToken,
    ): Promise<AxiosResponse<T>> =>
      axiosInstance.get<T>(url, buildConfig(params, headers, cancelToken)),
  };
}
