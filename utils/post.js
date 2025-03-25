// import deleteUserData from "./deleteUserData"
import axios from "axios";
import toastMessage from "./toast";

const ENDPOINT = 'https://lyronenergy-backend.vercel.app/'

const POST = async ({
  url,
  body = {},
  token = "",
  method = "POST",
  headersObj = { "Content-Type": "application/json" },
}) => {
  url = ENDPOINT + url;
  const headers = { ...headersObj };
//   const formBody =
//     headers["Content-Type"] == "application/json" ? JSON.stringify(body) : body;
//   token ? (headers["Authorization"] = "Token " + token) : false;
  const res = await axios
    .post(url, body, { withCredentials: true, headers: headers })
    .catch((e) => {
      toastMessage("error", e);
    });
  return res.data;
};

export default POST;
