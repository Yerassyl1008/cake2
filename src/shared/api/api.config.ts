export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL,
  VERSION: "v1",
  SEGMENT: "web",
} as const;
export const getBaseUrl = (): string => {
  if(process.env.NODE_ENV === 'production') {
    return `/api/${API_CONFIG.VERSION}/${API_CONFIG.SEGMENT}`;
  } else {
    return `${API_CONFIG.BASE_URL}/api/${API_CONFIG.VERSION}/${API_CONFIG.SEGMENT}`;
  }
}