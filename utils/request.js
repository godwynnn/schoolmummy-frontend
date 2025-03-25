import axios from "axios";

const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT



const refreshToken = async () => {
    const response = await axios
    .post(ENDPOINT + "/auth/token/refresh", {}, { withCredentials: true })
    .catch((error) => {});
  return response;
};

export const GET = async ({ url, token = "" }) => {
  url = ENDPOINT + url;
  const headers = { "Content-Type": "application/json" };
  // token ? (headers["Authorization"] = "Token " + token) : false;
  const response = await axios
    .get(url, { withCredentials: true })
    .catch(async (error) => {
      if (error.response.status == 401) {
        const refresh_reponse = await refreshToken();
        if (refresh_reponse?.data['refreshed'] == true) {
          return await axios
            .get(url, { withCredentials: true })
            .catch((error) => {
              return { error: error, status: "error" };
            });
        } else {
          return { error: error, status: "error" };
        }
      }
    });

  if (response?.data) {
    return response.data;
  }
  else{
    return {}
  }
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
   headers["Content-Type"]="application/json";
  token ? (headers["Authorization"] = "Token " + token) : false;
  const response = await axios
    .post(url, body, { withCredentials: true, headers: headers })
    .catch(async (error) => {
      if (error.response.status == 401) {
        const refresh_reponse = await refreshToken();
        if (refresh_reponse?.data['refreshed'] == true) {
          return await axios
            .post(url, { withCredentials: true })
            .catch((error) => {
              return { error: error, status: "error" };
            });
        } else {
          return { error: error, status: "error" };
        }
      }
    });
  if (response?.data) {
    console.log(response);
    return response.data;
  }
};

export const DELETE = async ({
  url,
  body = {},
  token = "",
  method = "DELETE",
  headersObj = { "Content-Type": "application/json" },
}) => {
  url = ENDPOINT + url;
  let headers = { ...headersObj };
   headers["Content-Type"]="application/json";
  token ? (headers["Authorization"] = "Token " + token) : false;
  const response = await axios
    .delete(url,{withCredentials:true,data:body})
    .catch(async (error) => {
      if (error.response.status == 401) {
        const refresh_reponse = await refreshToken();
        if (refresh_reponse?.data['refreshed'] == true) {
          return await axios
            .delete(url,{withCredentials:truez,data:body})
            .catch((error) => {
              return { error: error, status: "error" };
            });
        } else {
          return { error: error, status: "error" };
        }
      }
    });
  if (response?.data) {
    console.log(response);
    return response.data;
  }
};