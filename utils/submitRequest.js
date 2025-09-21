// utils/submitRequest.js
import { buildFormData } from "./buildFormData";
import toastMessage from "./toast";
import { GET, POST, PUT, DELETE } from "./request"; // your request layers

export const submitRequest = async ({
  url,
  method = "POST", // GET, POST, PUT, PATCH, DELETE
  data = null,
  params = null, // query params for GET
  asJson = false, // toggle JSON vs FormData
  onSuccess,
  onError,
  setIsLoading,
  navigate,
  retries = 1, // NEW: retry attempts
  retryDelay = 1000, // NEW: delay between retries (ms)
}) => {
  const attemptRequest = async (attempt = 0) => {
    try {
      setIsLoading?.(true);

      let payload = null;
      let headersObj = { Accept: "application/json" };

      // Handle GET query params
      if (method === "GET" && params) {
        const query = new URLSearchParams(params).toString();
        url += (url.includes("?") ? "&" : "?") + query;
      }

      // Handle payload for POST, PUT, PATCH, DELETE
      if (method !== "GET" && data) {
        if (asJson) {
          payload = JSON.stringify(data);
          headersObj["Content-Type"] = "application/json";
        } else {
          payload = buildFormData(data);
        }
      }

      // Pick correct request method
      const requestMethod = { GET, POST, PUT, DELETE }[method] || POST;

      const response = await requestMethod({
        url,
        body: payload,
        headersObj,
        params,
      });

      if (response?.status === "success") {
        onSuccess?.(response);
      } else {
        onError?.(response);
      }
      return response;
    } catch (error) {
      // Retry only for network or 5xx errors
      const shouldRetry =
        (!error.response || (error.response.status >= 500 && error.response.status < 600)) &&
        attempt < retries;

      if (shouldRetry) {
        await new Promise((res) => setTimeout(res, retryDelay));
        return attemptRequest(attempt + 1);
      }

      // toastMessage("error", error.message || "Request failed");
      onError?.(error);
      setIsLoading(()=>false)
      return null;
    } finally {
      setIsLoading?.(false);
    }
  };

  return attemptRequest();
};
