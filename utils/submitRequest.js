import { buildFormData } from "./buildFormData";
import { DELETE, GET, POST, PUT } from "./request"; // your request layers

// Normalize URL: remove leading/trailing slashes
const normalizeUrl = (url) => {
  if (!url) return "";
  return url.replace(/^\/+|\/+$/g, ""); // strip leading + trailing slashes
};

export const submitRequest = async ({
  url,
  method = "POST", // GET, POST, PUT, PATCH, DELETE
  data = null,
  params = null, // query params for GET
  asJson = true, // toggle JSON vs FormData
  onSuccess,
  onError,
  setIsLoading,
  navigate,
  retries = 1, // retry attempts
  retryDelay = 1000, // delay between retries (ms)
}) => {
  const attemptRequest = async (attempt = 0) => {
    try {
      setIsLoading?.(true);

      let payload = null;
      let headersObj = { Accept: "application/json" };

      // Normalize URL before processing
      let normalizedUrl = "/" + normalizeUrl(url);

      // Handle GET query params
      if (method === "GET" && params) {
        const query = new URLSearchParams(params).toString();
        normalizedUrl += (normalizedUrl.includes("?") ? "&" : "?") + query;
        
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
        url: normalizedUrl,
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
        (!error.response ||
          (error.response.status >= 500 && error.response.status < 600)) &&
        attempt < retries;

      if (shouldRetry) {
        await new Promise((res) => setTimeout(res, retryDelay));
        return attemptRequest(attempt + 1);
      }

      onError?.(error);
      setIsLoading?.(false);
      return null;
    } finally {
      setIsLoading?.(false);
    }
  };

  return attemptRequest();
};
