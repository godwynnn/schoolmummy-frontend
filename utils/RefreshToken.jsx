import axios from "axios";
import React from "react";

function RefreshToken({ stateSetter }) {
  axios
    .post(ENDPOINT + "/auth/token/refresh", {}, { withCredentials: true })
    .then((response) => {
        stateSetter(()=>response.data)
    })
    .catch((error) => {
      localStorage.clear();
    });
}

export default RefreshToken;
