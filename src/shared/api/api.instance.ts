import axios, { AxiosRequestConfig } from "axios";

export const apiInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL, //getBaseUrl(),
    // withCredentials: true,
    headers: {
      "Content-Type": "application/json",
    },
  });
  
  export const createInstance = async <T>(
    config: AxiosRequestConfig,
    options?: AxiosRequestConfig,
  ): Promise<T> => {
    const r =  await apiInstance({
      ...config,
      ...options,
    });
    return r.data;
  };