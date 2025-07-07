import axios from "axios";
import toastMessage from "./toast";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function getCookie(name) {
  // alert("ALL COOKIES: " + document.cookie);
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

const refreshToken = async () => {
  const response = await axios
    .post(ENDPOINT + "/auth/token/refresh", {}, { withCredentials: true })
    .catch((error) => {
      localStorage.clear();
      // window.location = "/auth/login";
    });
  return response;
};

export const GET = async ({ url, params }) => {
  url = ENDPOINT + url;
  const headers = { "Content-Type": "application/json" };
  // token ? (headers["Authorization"] = "Token " + token) : false;
  const csrftoken = getCookie("csrftoken");

  const response = await axios
    .get(url, { withCredentials: true, params: params })
    .then((response) => {
      return response.data;
    })
    .catch(async (error) => {
      if (error.response.status == 401) {
        const refresh_reponse = await refreshToken();
        if (refresh_reponse?.data["refreshed"] == true) {
          return await axios
            .get(url, {
              withCredentials: true,
              headers: { ...headers, "X-CSRFToken": csrftoken },
            })
            .then((response) => {
              return response.data;
            })
            .catch((error) => {
              return { error: error, status: "error" };
            });
        } else {
          localStorage.clear();
          // window.location = "/auth/login";
          return error.response;
        }
      } else if (error.response.status == 404) {
        error.response.data.error
          ? toastMessage("error", error.response.data.error)
          : toastMessage("error", "Resource not found");
        return error.response.data;
      } else if (error.response.status == 400) {
        // error.response.data.error
        //   ? toastMessage("error", error.response.data.error)
        //   : toastMessage("error", "Bad Request");
        return error.response.data;
      } else {
        toastMessage("error", "An Error occured. Try again later");
        return error.response.data;
      }
    });
  return response;
};

export const POST = async ({
  url,
  body = {},
  token = "",
  method = "POST",
  headersObj = { "Content-Type": "application/json" },
}) => {
  url = ENDPOINT + url;
  let headers = { ...headersObj };
  const csrftoken = getCookie("csrftoken");
  const response = await axios
    .post(url, body, {
      withCredentials: true,
      headers: {
        ...headers,
        "X-CSRFToken": csrftoken,
      },
    })
    .then((response) => {
      return response.data;
    })
    .catch(async (error) => {
      if (error.response.status == 401) {
        const refresh_reponse = await refreshToken();
        if (refresh_reponse?.data["refreshed"] == true) {
          return await axios
            .post(url, body, {
              withCredentials: true,
              headers: { ...headers, "X-CSRFToken": csrftoken },
            })
            .then((response) => {
              return response.data;
            })
            .catch((error) => {
              return { error: error, status: "error" };
            });
        } else {
          localStorage.clear();
          return error.response.data;
        }
      } else if (error.response.status == 404) {
        error.response.data.error
          ? toastMessage("error", error.response.data.error)
          : toastMessage("error", "Resource not found");
        return error.response.data;
      } else if (error.response.status == 400) {
        // error.response.data.error
        //   ? toastMessage("error", error.response.data.error)
        //   : toastMessage("error", "Bad Request");
        return error.response.data;
      } else {
        toastMessage("error", "An Error occured. Try again later");
        return error.response.data;
      }
    });
  return response;
};

export const PUT = async ({
  url,
  body = {},
  headersObj = { "Content-Type": "application/json" },
}) => {
  url = ENDPOINT + url;
  let headers = { ...headersObj };
  const csrftoken = getCookie("csrftoken");

  const response = await axios
    .put(url, body, {
      withCredentials: true,
      headers: { ...headers, "X-CSRFToken": csrftoken },
    })
    .then((response) => {
      return response.data;
    })
    .catch(async (error) => {
      if (error.response.status == 401) {
        const refresh_reponse = await refreshToken();
        if (refresh_reponse?.data["refreshed"] == true) {
          return await axios
            .put(url, body, {
              withCredentials: true,
              headers: { ...headers, "X-CSRFToken": csrftoken },
            })
            .then((response) => {
              return response.data;
            })
            .catch((error) => {
              return { error: error, status: "error" };
            });
        } else {
          localStorage.clear();
          // window.location = "/auth/login";

          return error.response.data;
        }
      } else if (error.response.status == 404) {
        error.response.data.error
          ? toastMessage("error", error.response.data.error)
          : toastMessage("error", "Resource not found");
        return error.response.data;
      } else if (error.response.status == 400) {
        // error.response.data.error
        //   ? toastMessage("error", error.response.data.error)
        //   : toastMessage("error", "Bad Request");
        return error.response.data;
      } else {
        toastMessage("error", "An Error occured. Try again later");
        return error.response.data;
      }
    });
  return response;
};

export const DELETE = async ({
  url,
  body = {},
  headersObj = { "Content-Type": "application/json" },
}) => {
  const csrftoken = getCookie("csrftoken");

  url = ENDPOINT + url;
  let headers = { ...headersObj };
  const response = await axios
    .delete(url, { withCredentials: true, data: body })
    .then((response) => {
      return response.data;
    })
    .catch(async (error) => {
      if (error.response.status == 401) {
        const refresh_reponse = await refreshToken();
        if (refresh_reponse?.data["refreshed"] == true) {
          return await axios
            .delete(url, { withCredentials: true, data: body })
            .then((response) => {
              return response.data;
            })
            .catch((error) => {
              return { error: error, status: "error" };
            });
        } else {
          localStorage.clear();
          // window.location = "/auth/login";

          return error.response.data;
        }
      } else if (error.response.status == 404) {
        error.response.data.error
          ? toastMessage("error", error.response.data.error)
          : toastMessage("error", "Resource not found");
        return error.response.data;
      } else if (error.response.status == 400) {
        // error.response.data.error
        //   ? toastMessage("error", error.response.data.error)
        //   : toastMessage("error", "Bad Request");
        return error.response.data;
      } else {
        toastMessage("error", "An Error occured. Try again later");
        return error.response.data;
      }
    });
  return response;
};
