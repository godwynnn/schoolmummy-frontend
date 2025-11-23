import axios from "axios";

let ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;
// Remove trailing slash if present
if (ENDPOINT.endsWith("/")) {
  ENDPOINT = ENDPOINT.slice(0, -1);
}

// ----- UTILS -----
function getCSRFToken(name) {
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

const handleSessionExpired = () => {
  localStorage.setItem("redirectAfterLogin", window.location.pathname);
  localStorage.clear();
};

const refreshToken = async () => {
  try {
    const response = await axios.post(
      `${ENDPOINT}/auth/token/refresh`,
      {},
      { withCredentials: true }
    );
    return response;
  } catch (error) {
    handleSessionExpired();
    return null;
  }
};

const handleError = (error) => {
  if (!error.response) {
    return { error: "Network error" };
  }

  const status = error.response?.status;
  const data = error.response?.data;

  if (status === 401 || status === 403) {
    return { refreshRequired: true, ...data };
  } else if (status === 404) {
    return data;
  } else if (status === 400) {
    return data;
  } else {
    return data;
  }
};

// ----- GENERIC REQUEST -----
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

// ----- METHODS -----
export const GET = async ({ url, params = {} }) => {
  return requestWithRetry(() =>
    axios.get(`${ENDPOINT}${url}`, {
      withCredentials: true,
      params,
    })
  );
};

export const POST = async ({
  url,
  body = {},
  headersObj = { "Content-Type": "application/json" },
}) => {
  const csrftoken = localStorage.getItem("csrfToken");
<<<<<<< HEAD
  console.log(csrftoken)
=======
>>>>>>> 2f0854d80ac206f687a9475367fb57d977df09fb

  return requestWithRetry(() =>
    axios.post(`${ENDPOINT}${url}`, body, {
      withCredentials: true,
      headers: {
        ...headersObj,
        "X-CSRFToken": csrftoken,
      },
    })
  );
};

export const PUT = async ({
  url,
  body = {},
  headersObj = { "Content-Type": "application/json" },
}) => {
  const csrftoken = localStorage.getItem("csrfToken");

  return requestWithRetry(() =>
    axios.put(`${ENDPOINT}${url}`, body, {
      withCredentials: true,
      headers: {
        ...headersObj,
        "X-CSRFToken": csrftoken,
      },
    })
  );
};

export const DELETE = async ({
  url,
  body = {},
  headersObj = { "Content-Type": "application/json" },
}) => {
  const csrftoken = localStorage.getItem("csrfToken");

  return requestWithRetry(() =>
    axios.delete(`${ENDPOINT}${url}`, {
      withCredentials: true,
      headers: {
        ...headersObj,
        "X-CSRFToken": csrftoken,
      },
      data: body,
    })
  );
<<<<<<< HEAD
};
=======
};
>>>>>>> 2f0854d80ac206f687a9475367fb57d977df09fb
