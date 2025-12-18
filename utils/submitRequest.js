import { buildFormData } from "./buildFormData";
import { DELETE, GET, POST, PUT } from "./request"; // your request layers

// Normalize URL: remove leading/trailing slashes
const normalizeUrl = (url) => {
  if (!url) return "";
  return url.replace(/^\/+|\/+$/g, "");
};

export const submitRequest = async ({
  url,
  method = "POST",
  data = null,
  params = null,
  asJson = true,
  onSuccess,
  onError,
  setIsLoading,
  navigate,
  retries = 1,
  retryDelay = 1000,
}) => {
  const attemptRequest = async (attempt = 0) => {
    try {
      setIsLoading?.(true);

      let payload = null;
      let headersObj = { Accept: "application/json" };

      const normalizedUrl = "/" + normalizeUrl(url);

      // Handle GET query params
      let finalUrl = normalizedUrl;
      if (method === "GET" && params) {
        const query = new URLSearchParams(params).toString();
        finalUrl += (finalUrl.includes("?") ? "&" : "?") + query;
      }

      // Handle payload for POST, PUT, PATCH, DELETE
      if (method !== "GET" && data) {
        if (asJson) {
          payload = JSON.stringify(data);
          headersObj["Content-Type"] = "application/json";
        } else {
          // Build FormData (for files)
          payload = buildFormData(data);
          // Do NOT set Content-Type manually, Axios will handle it
        }
      }

      const requestMethod = { GET, POST, PUT, DELETE }[method] || POST;

      const response = await requestMethod({
        url: finalUrl,
        body: payload,
        headersObj,
        params,
      });

      if (response?.status === "success" || response.status <300) {
        onSuccess?.(response);
      } else {
        onError?.(response);
      }

      return response;
    } catch (error) {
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
