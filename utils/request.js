import axios from "axios";

let ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;
if (ENDPOINT.endsWith("/")) ENDPOINT = ENDPOINT.slice(0, -1);

// -------------------------
// CSRF UTILS
// -------------------------
function getCSRFToken(name = "csrftoken") {
  let cookieValue = null;
  if (document.cookie && document.cookie !== "") {
    const cookies = document.cookie.split(";");

    for (let cookie of cookies) {
      cookie = cookie.trim();
      if (cookie.startsWith(name + "=")) {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}

// -------------------------
// SESSION HANDLING
// -------------------------
const handleSessionExpired = () => {
  localStorage.setItem("redirectAfterLogin", window.location.pathname);
  localStorage.clear();
};

const refreshToken = async () => {
  try {
    return await axios.post(
      `${ENDPOINT}/auth/token/refresh/`,
      {},
      { withCredentials: true }
    );
  } catch (err) {
    handleSessionExpired();
    return null;
  }
};

// -------------------------
// ERROR HANDLING
// -------------------------
const handleError = (error) => {
  if (!error.response) return { error: "Network error" };

  const status = error.response.status;
  const data = error.response.data;

  // 🔥 Log for debugging 415 errors
  console.error("🔥 API ERROR INFO:");
  console.log("Status:", status);
  console.log("Response headers:", error.response.headers);
  console.log("Request headers:", error.config?.headers);
  console.log("Data sent:", error.config?.data);

  if (status === 401 || status === 403)
    return { refreshRequired: true, ...data };

  if (status === 404 || status === 400) return data;

  return data;
};

// -------------------------
// GENERIC REQUEST WRAPPER
// -------------------------
const requestWithRetry = async (axiosRequest) => {
  try {
    const response = await axiosRequest();
    return response?.data;
  } catch (error) {
    const result = handleError(error);

    if (result.refreshRequired) {
      const refreshed = await refreshToken();

      if (refreshed) {
        try {
          const retryResponse = await axiosRequest();
          return retryResponse?.data;
        } catch (retryError) {
          return handleError(retryError);
        }
      } else {
        return { error: "Session expired. Please log in again." };
      }
    }

    return result;
  }
};

// -------------------------
// AXIOS CONFIG
// -------------------------
const axiosConfig = (method, url, body = {}, extraHeaders = {}) => {
  const csrftoken = getCSRFToken();

  const isFormData = body instanceof FormData;

  const headers = {
    "X-CSRFToken": csrftoken,
    ...extraHeaders,
  };

  // ❗ DO NOT manually set Content-Type for FormData
  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  return {
    method,
    url: `${ENDPOINT}${url}`,
    data: body,
    withCredentials: true,
    headers,
  };
};

// -------------------------
// EXPORTS
// -------------------------
export const GET = async ({ url, params = {}, headers = {} }) =>
  requestWithRetry(() =>
    axios({
      ...axiosConfig("get", url, {}, headers),
      params,
    })
  );

export const POST = async ({ url, body = {}, headers = {} }) =>
  requestWithRetry(() =>
    axios(axiosConfig("post", url, body, headers))
  );

export const PUT = async ({ url, body = {}, headers = {} }) =>
  requestWithRetry(() =>
    axios(axiosConfig("put", url, body, headers))
  );

export const DELETE = async ({ url, body = {}, headers = {} }) =>
  requestWithRetry(() =>
    axios(axiosConfig("delete", url, body, headers))
  );
