import axios from "axios";
import { ENDPOINT } from "./env";

/* ------------------------------------------------------------------ */
/* CONFIG                                                             */
/* ------------------------------------------------------------------ */

if (!ENDPOINT) {
  throw new Error("VITE_APP_API_ENDPOINT is not defined");
}

if (ENDPOINT.endsWith("/")) {
  ENDPOINT = ENDPOINT.slice(0, -1);
}

/* ------------------------------------------------------------------ */
/* SESSION / AUTH                                                      */
/* ------------------------------------------------------------------ */

const handleSessionExpired = () => {
  const redirectPath = window.location.pathname;
  localStorage.clear();
  localStorage.setItem("redirectAfterLogin", redirectPath);

  // if (!window.location.pathname.startsWith("/auth")) {
  //   window.location.href = "/auth/login";
  // }
};

const refreshToken = async () => {
  return axios.post(
    `${ENDPOINT}/auth/token/refresh`,
    {},
    { withCredentials: true },
  );
};

/* ------------------------------------------------------------------ */
/* ERROR NORMALIZATION                                                 */
/* ------------------------------------------------------------------ */

const normalizeAxiosError = (error) => {
  // Network / CORS / preflight / blocked request
  if (!error || !error.response) {
    return {
      status: 0,
      message: "Network error. Please check your connection.",
      data: null,
    };
  }

  return {
    status: error.response.status,
    message:
      error.response.data?.detail ||
      error.response.data?.message ||
      error.response.statusText ||
      "Request failed",
    data: error.response.data,
  };
};

/* ------------------------------------------------------------------ */
/* CORE REQUEST (HTTP-PURE)                                            */
/* ------------------------------------------------------------------ */

const requestWithRetry = async (axiosRequest) => {
  try {
    const response = await axiosRequest();
    return response.data; // ✅ ONLY 2xx reaches here
  } catch (error) {
    const status = error?.response?.status;

    // 🔁 Refresh token ONLY for auth errors
    if (status === 401 || status === 403) {
      try {
        await refreshToken();
        const retryResponse = await axiosRequest();
        return retryResponse.data;
      } catch (refreshError) {
        handleSessionExpired();
        throw normalizeAxiosError(refreshError);
      }
    }

    // ❌ All other failures propagate
    throw normalizeAxiosError(error);
  }
};

/* ------------------------------------------------------------------ */
/* HTTP METHODS                                                        */
/* ------------------------------------------------------------------ */

export const GET = ({ url, params = {} }) => {
  if (!url) throw new Error("GET request requires a url");

  return requestWithRetry(() =>
    axios.get(`${ENDPOINT}${url}`, {
      withCredentials: true,
      params,
    }),
  );
};

export const POST = ({
  url,
  body = {},
  headersObj = { "Content-Type": "application/json" },
}) => {
  if (!url) throw new Error("POST request requires a url");

  const csrftoken = localStorage.getItem("csrfToken");
  return requestWithRetry(() =>
    axios.post(`${ENDPOINT}${url}`, body, {
      withCredentials: true,
      headers: {
        ...headersObj,
        ...(csrftoken && { "X-CSRFToken": csrftoken }),
      },
    }),
  );
};

export const PUT = ({
  url,
  body = {},
  headersObj = { "Content-Type": "application/json" },
}) => {
  if (!url) throw new Error("PUT request requires a url");

  const csrftoken = localStorage.getItem("csrfToken");

  return requestWithRetry(() =>
    axios.put(`${ENDPOINT}${url}`, body, {
      withCredentials: true,
      headers: {
        ...headersObj,
        ...(csrftoken && { "X-CSRFToken": csrftoken }),
      },
    }),
  );
};

export const DELETE = ({
  url,
  body = {},
  headersObj = { "Content-Type": "application/json" },
}) => {
  if (!url) throw new Error("DELETE request requires a url");

  const csrftoken = localStorage.getItem("csrfToken");

  return requestWithRetry(() =>
    axios.delete(`${ENDPOINT}${url}`, {
      withCredentials: true,
      headers: {
        ...headersObj,
        ...(csrftoken && { "X-CSRFToken": csrftoken }),
      },
      data: body,
    }),
  );
};
