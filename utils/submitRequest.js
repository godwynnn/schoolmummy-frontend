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

      let finalUrl = normalizeUrl(url);

      // GET params
      if (method === "GET" && params) {
        const query = new URLSearchParams(params).toString();
        finalUrl += `?${query}`;
      }

      // Body
      if (method !== "GET" && data) {
        if (asJson) {
          payload = JSON.stringify(data);
          headersObj["Content-Type"] = "application/json";
        } else {
          payload = buildFormData(data);
        }
      }

      const requestMethod = { GET, POST, PUT, DELETE }[method] || POST;

      const response = await requestMethod({
        url: "/" + finalUrl,
        body: payload,
        headersObj,
      });

      onSuccess?.(response);
      return response;
    } catch (error) {
      const shouldRetry =
        attempt < retries &&
        (error.status === 0 || (error.status >= 500 && error.status < 600));

      if (shouldRetry) {
        await new Promise((res) => setTimeout(res, retryDelay));
        return attemptRequest(attempt + 1);
      }

      onError?.(error);
      return null;
    } finally {
      setIsLoading?.(false);
    }
  };

  return attemptRequest();
};
