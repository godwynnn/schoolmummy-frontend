import React, { useState } from "react";
import RefreshToken from "./RefreshToken";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function POST({
  url,
  body = {},
  token = "",
  method = "POST",
  headersObj = { "Content-Type": "application/json" },
  stateSetter,
}) {
  url = ENDPOINT + url;
  let headers = { ...headersObj };
  const [refresh, setRefresh] = useState("");
  axios
    .post(url, body, { withCredentials: true, headers: headers })
    .then((response) => {
      stateSetter(() => response.data);
    })
    .catch(async (error) => {
      if (error.response.status == 401) {
        <RefreshToken stateSetter={setRefresh} />;
        if (refresh.data["refreshed"] == true) {
          return await axios
            .post(url, body, { withCredentials: true, headers: headers })
            .then((response) => {
              stateSetter(() => response.data);
            })
            .catch((error) => {
              stateSetter(() => ({ error: error, status: "error" }));
            });
        } else {
          localStorage.clear();
          stateSetter(() => error.response.data);
        }
      } else {
        stateSetter(() => error.response.data);
      }
    });
}

export default POST;
