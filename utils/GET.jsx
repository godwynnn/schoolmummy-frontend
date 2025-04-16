import React, { useState } from "react";
import RefreshToken from "./RefreshToken";
import axios from "axios";
const ENDPOINT = import.meta.env.VITE_APP_API_ENDPOINT;

function GET({
  url,
  body = {},
  token = "",
  method = "POST",
  headersObj = { "Content-Type": "application/json" },
  stateSetter,
}) {
    alert('Nice')
  url = ENDPOINT + url;
  let headers = { ...headersObj };
  const [refresh, setRefresh] = useState("");
  axios
    .get(url, { withCredentials: true, headers: headers })
    .then((response) => {
      stateSetter(() => response.data);
    })
    .catch(async (error) => {
      if (error.response.status == 401) {
        <RefreshToken stateSetter={setRefresh} />;
        if (refresh.data["refreshed"] == true) {
          return await axios
            .get(url, body, { withCredentials: true, headers: headers })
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
    return false
}

export default GET;
