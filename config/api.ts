import { create } from "apisauce";
import { HEADERS } from "@/constants/api";
import Constants from "expo-constants";

const createApi = () => {
  const baseURL =
    process.env.EXPO_PUBLIC_API_BASE_URL ||
    (Constants.expoConfig?.extra as any)?.API_BASE_URL ||
    undefined;

  return create({
    baseURL,
    timeout: 15000,
    headers: {
      [HEADERS.CONTENT_TYPE]: "application/json",
    },
  });
};

const api = createApi();

export default api;
